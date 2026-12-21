#!/usr/bin/env python3
"""Refresh videos.json from YouTube's public channel RSS feed (no API key)."""
import http.client
import json
import os
import re
import ssl
import sys
import tempfile
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

CHANNEL_ID = os.environ.get("YT_CHANNEL_ID", "UC2Oql-KGdR_DFOON-tVIPBQ")  # @UnleashedGG
FEED_URL = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
MAX_VIDEOS = int(os.environ.get("YT_MAX_VIDEOS", "12"))
OUT_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "videos.json")
RETRY_DELAYS = (2, 4, 8)
RETRYABLE_HTTP = {408, 429, 500, 502, 503, 504}
NETWORK_ERRORS = (urllib.error.URLError, TimeoutError, ConnectionError, http.client.IncompleteRead)
MAX_CACHE_AGE = timedelta(hours=24)

NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


def retryable(error):
    if isinstance(error, urllib.error.HTTPError):
        return error.code in RETRYABLE_HTTP
    return not isinstance(getattr(error, "reason", error), ssl.SSLCertVerificationError)


def retry_after(header):
    """Honor seconds or an HTTP date; ignore a malformed hint."""
    try:
        return int(header)
    except (TypeError, ValueError):
        try:
            return (parsedate_to_datetime(header) - datetime.now(timezone.utc)).total_seconds()
        except (TypeError, ValueError, OverflowError):
            return 0


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "unleashed-web-feed/1.0"})
    for delay in (*RETRY_DELAYS, None):  # Four attempts; no sleep after the last.
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return resp.read()
        except NETWORK_ERRORS as error:
            if isinstance(error, urllib.error.HTTPError):
                hint = retry_after(error.headers.get("Retry-After") if error.headers else None)
                error.close()
            else:
                hint = 0
            if delay is None or not retryable(error) or hint > 30:
                raise  # Never retry sooner than a server's long Retry-After.
            delay = max(delay, hint)
            print(f"WARNING: {error}; retrying in {delay:g}s.", file=sys.stderr)
            time.sleep(delay)


def validate_videos(videos):
    """Refuse empty or incomplete lists, including a broken entry among good ones."""
    if not isinstance(videos, list) or not videos:
        raise ValueError("No videos in feed")
    ids = set()
    for video in videos:
        if not isinstance(video, dict) or not all(
            isinstance(video.get(key), str) and video[key].strip()
            for key in ("id", "title", "published", "thumb", "url")
        ):
            raise ValueError("Incomplete video entry")
        vid = video["id"]
        if not re.fullmatch(r"[A-Za-z0-9_-]{11}", vid) or vid in ids:
            raise ValueError("Invalid or duplicate video ID")
        if datetime.fromisoformat(video["published"].replace("Z", "+00:00")).tzinfo is None:
            raise ValueError("Invalid publication date")
        ids.add(vid)


def parse_feed(raw):
    root = ET.fromstring(raw)
    # Temporary integration diagnosis (test branch only; no response body logged).
    channel = root.findtext("yt:channelId", namespaces=NS)
    entries = root.findall("a:entry", NS)
    print("Feed diagnostic:",
          "is_atom=", root.tag == f"{{{NS['a']}}}feed",
          "root_channel_present=", channel is not None,
          "root_channel_exact=", channel == CHANNEL_ID,
          "root_channel_without_UC_prefix=", channel == CHANNEL_ID.removeprefix("UC"),
          "entries=", len(entries),
          "entry_channels_matching=", sum(e.findtext("yt:channelId", namespaces=NS) == CHANNEL_ID for e in entries))
    if root.tag != f"{{{NS['a']}}}feed" or root.findtext("yt:channelId", CHANNEL_ID, NS) != CHANNEL_ID:
        raise ValueError("Unexpected YouTube feed or channel")
    videos = []
    for entry in root.findall("a:entry", NS)[:MAX_VIDEOS]:
        vid = entry.findtext("yt:videoId", namespaces=NS)
        videos.append({
            "id": vid,
            "title": entry.findtext("a:title", namespaces=NS),
            "published": entry.findtext("a:published", namespaces=NS),
            "thumb": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg",
            "url": f"https://www.youtube.com/watch?v={vid}",
        })
    validate_videos(videos)
    return videos


def keep_existing(error):
    """Warn for a recent usable cache; fail after 24h so outages stay visible."""
    try:
        cached = json.loads(Path(OUT_PATH).read_text(encoding="utf-8"))
        if not isinstance(cached, dict) or cached.get("channel") != CHANNEL_ID:
            raise ValueError("Wrong cached channel")
        validate_videos(cached["videos"])
        if cached.get("count") != len(cached["videos"]) or not isinstance(cached.get("updated"), str):
            raise ValueError("Invalid cache metadata")
        age = datetime.now(timezone.utc) - datetime.fromisoformat(cached["updated"].replace("Z", "+00:00"))
        if not timedelta(0) <= age < MAX_CACHE_AGE:
            raise ValueError("Cache is stale or has an invalid timestamp")
    except (OSError, ValueError, TypeError, KeyError) as invalid:
        print(f"ERROR: {error}; {invalid}; videos.json unchanged.", file=sys.stderr)
        return 1
    print(f"WARNING: {error}; keeping recent videos.json unchanged.", file=sys.stderr)
    if os.environ.get("GITHUB_ACTIONS") == "true":
        print("::warning::YouTube refresh skipped; serving last-known-good videos.json.")
    return 0


def main():
    if MAX_VIDEOS <= 0:
        print("ERROR: YT_MAX_VIDEOS must be positive.", file=sys.stderr)
        return 1
    try:
        raw = fetch(FEED_URL)
    except NETWORK_ERRORS as error:
        if retryable(error):
            return keep_existing(error)
        print(f"ERROR: {error}; videos.json unchanged.", file=sys.stderr)
        return 1
    try:
        videos = parse_feed(raw)
    except (ET.ParseError, ValueError, LookupError) as error:
        return keep_existing(error)

    payload = {
        "channel": CHANNEL_ID,
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "count": len(videos),
        "videos": videos,
    }
    # Only replace the existing file once the entire JSON has been written.
    with tempfile.TemporaryDirectory(dir=Path(OUT_PATH).parent) as directory:
        path = Path(directory) / "videos.json"
        path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        os.replace(path, OUT_PATH)
    print(f"Wrote {len(videos)} videos to {OUT_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
