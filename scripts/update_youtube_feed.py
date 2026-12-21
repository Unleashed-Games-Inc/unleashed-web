#!/usr/bin/env python3
"""Fetch the latest videos from the Unleashed Games YouTube channel and write videos.json.

Uses YouTube's public per-channel RSS feed — no API key required. Run locally or via
the youtube-feed GitHub Action (.github/workflows/youtube-feed.yml).
"""
import http.client
import json
import os
import re
import ssl
import stat
import sys
import tempfile
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

CHANNEL_ID = os.environ.get("YT_CHANNEL_ID", "UC2Oql-KGdR_DFOON-tVIPBQ")  # @UnleashedGG
FEED_URL = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
MAX_VIDEOS = int(os.environ.get("YT_MAX_VIDEOS", "12"))
OUT_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "videos.json")

MAX_ATTEMPTS = 4
REQUEST_TIMEOUT = 30
MAX_RETRY_DELAY = 30
RETRYABLE_HTTP = {408, 429, 500, 502, 503, 504}

NS = {
    "a": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
    "media": "http://search.yahoo.com/mrss/",
}


class FeedError(Exception):
    """A refresh could not be completed."""


class TemporaryFeedError(FeedError):
    """An upstream failure for which a valid existing feed may be used."""


def retry_delay(attempt: int, retry_after: str | None) -> float:
    """Exponential backoff, respecting Retry-After when it requests a longer wait."""
    delay = min(2 ** attempt, MAX_RETRY_DELAY)
    if retry_after:
        try:
            seconds = int(retry_after)
        except ValueError:
            try:
                when = parsedate_to_datetime(retry_after)
                if when.tzinfo is None:
                    when = when.replace(tzinfo=timezone.utc)
                seconds = max(0, (when - datetime.now(timezone.utc)).total_seconds())
            except (TypeError, ValueError, OverflowError):
                return delay
        delay = max(delay, seconds)
    return delay


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "unleashed-web-feed/1.0"})
    for attempt in range(1, MAX_ATTEMPTS + 1):
        retry_after = None
        try:
            with urllib.request.urlopen(req, timeout=REQUEST_TIMEOUT) as resp:
                return resp.read()
        except urllib.error.HTTPError as exc:
            retry_after = exc.headers.get("Retry-After") if exc.headers else None
            exc.close()
            if exc.code not in RETRYABLE_HTTP:
                raise FeedError(f"Non-retryable YouTube HTTP {exc.code}") from exc
            error = exc
        except urllib.error.URLError as exc:
            if isinstance(exc.reason, ssl.SSLCertVerificationError):
                raise FeedError("YouTube TLS certificate verification failed") from exc
            error = exc
        except (TimeoutError, ConnectionError, http.client.IncompleteRead) as exc:
            error = exc

        if attempt == MAX_ATTEMPTS:
            raise TemporaryFeedError(
                f"YouTube request failed after {attempt} attempts: {error}"
            ) from error
        delay = retry_delay(attempt, retry_after)
        if delay > MAX_RETRY_DELAY:
            # Do not retry sooner than the server requested or wait without bound.
            raise TemporaryFeedError(
                "YouTube requested a Retry-After longer than the retry budget"
            ) from error
        print(f"WARNING: YouTube attempt {attempt}/{MAX_ATTEMPTS} failed "
              f"({error}); retrying in {delay:g}s.", file=sys.stderr)
        time.sleep(delay)


def valid_timestamp(value) -> bool:
    if not isinstance(value, str):
        return False
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00")).tzinfo is not None
    except ValueError:
        return False


def make_video(vid, title, published) -> dict:
    if not isinstance(vid, str) or not re.fullmatch(r"[A-Za-z0-9_-]{11}", vid):
        raise ValueError("missing or invalid video ID")
    if not isinstance(title, str) or not title.strip():
        raise ValueError("missing video title")
    if not valid_timestamp(published):
        raise ValueError("missing or invalid publication date")
    return {
        "id": vid,
        "title": title,
        "published": published,
        "thumb": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg",
        "url": f"https://www.youtube.com/watch?v={vid}",
    }


def parse_feed(raw: bytes) -> list[dict]:
    try:
        root = ET.fromstring(raw)
        if root.tag != f"{{{NS['a']}}}feed":
            raise ValueError("response is not an Atom feed")
        channel = root.findtext("yt:channelId", namespaces=NS)
        if channel is not None and channel != CHANNEL_ID:
            raise ValueError("response is for a different channel")

        # Reject a malformed candidate as a whole; never overwrite a good feed
        # with the incomplete subset left after dropping broken entries.
        videos = []
        ids = set()
        for entry in root.findall("a:entry", NS)[:MAX_VIDEOS]:
            channel = entry.findtext("yt:channelId", namespaces=NS)
            if channel is not None and channel != CHANNEL_ID:
                raise ValueError("video is for a different channel")
            video = make_video(
                entry.findtext("yt:videoId", namespaces=NS),
                entry.findtext("a:title", namespaces=NS),
                entry.findtext("a:published", namespaces=NS),
            )
            if video["id"] in ids:
                raise ValueError("duplicate video ID")
            ids.add(video["id"])
            videos.append(video)
        if not videos:
            raise ValueError("feed contains no videos")
        return videos
    except (ET.ParseError, ValueError) as exc:
        raise TemporaryFeedError(f"Invalid YouTube feed: {exc}") from exc


def has_valid_existing_feed(path: str) -> bool:
    """Only allow a degraded-success refresh if the current cache is usable."""
    try:
        with open(path, encoding="utf-8") as f:
            payload = json.load(f)
        if not isinstance(payload, dict) or payload.get("channel") != CHANNEL_ID:
            return False
        videos = payload.get("videos")
        if (not isinstance(videos, list) or not videos or
                type(payload.get("count")) is not int or payload["count"] != len(videos) or
                not valid_timestamp(payload.get("updated"))):
            return False
        ids = set()
        for video in videos:
            if not isinstance(video, dict):
                return False
            expected = make_video(video.get("id"), video.get("title"), video.get("published"))
            if (video.get("thumb") != expected["thumb"] or
                    video.get("url") != expected["url"] or expected["id"] in ids):
                return False
            ids.add(expected["id"])
        return True
    except (OSError, ValueError):
        return False


def write_atomically(path: str, payload: dict) -> None:
    """Write beside the destination and replace it only after a complete write."""
    temp_path = None
    try:
        mode = stat.S_IMODE(os.stat(path).st_mode) if os.path.exists(path) else 0o644
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", dir=os.path.dirname(os.path.abspath(path)),
            prefix=".videos-", suffix=".tmp", delete=False
        ) as f:
            temp_path = f.name
            json.dump(payload, f, indent=2, ensure_ascii=False)
            f.write("\n")
            f.flush()
            os.fsync(f.fileno())
        os.chmod(temp_path, mode)
        os.replace(temp_path, path)
        temp_path = None
    finally:
        if temp_path is not None:
            os.unlink(temp_path)


def main() -> int:
    if MAX_VIDEOS <= 0:
        print("ERROR: YT_MAX_VIDEOS must be positive.", file=sys.stderr)
        return 1
    try:
        videos = parse_feed(fetch(FEED_URL))
    except TemporaryFeedError as exc:
        if has_valid_existing_feed(OUT_PATH):
            print(f"WARNING: {exc}; keeping last-known-good videos.json unchanged.",
                  file=sys.stderr)
            if os.environ.get("GITHUB_ACTIONS") == "true":
                print("::warning::YouTube refresh skipped; serving last-known-good videos.json.")
            return 0
        print(f"ERROR: {exc}; no valid existing feed to fall back on.", file=sys.stderr)
        return 1
    except FeedError as exc:
        print(f"ERROR: {exc}; videos.json was not changed.", file=sys.stderr)
        return 1

    payload = {
        "channel": CHANNEL_ID,
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "count": len(videos),
        "videos": videos,
    }
    try:
        write_atomically(OUT_PATH, payload)
    except OSError as exc:
        print(f"ERROR: Could not replace videos.json: {exc}", file=sys.stderr)
        return 1
    print(f"Wrote {len(videos)} videos to {OUT_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
