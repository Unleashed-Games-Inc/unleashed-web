"""Offline regression tests for the scheduled YouTube feed refresh."""
import copy
import io
import json
import ssl
import tempfile
import unittest
import urllib.error
from contextlib import redirect_stderr, redirect_stdout
from datetime import datetime, timedelta, timezone
from email.message import Message
from email.utils import format_datetime
from pathlib import Path
from unittest.mock import patch

from scripts import update_youtube_feed as feed

CHANNEL = "UC2Oql-KGdR_DFOON-tVIPBQ"
OLD_VIDEO = "AAAAAAAAAAA"
NEW_VIDEO = "BBBBBBBBBBB"
PUBLISHED = "2026-12-03T00:42:20+00:00"


def rss(*ids: str) -> bytes:
    entries = "".join(
        f"<entry><yt:videoId>{vid}</yt:videoId><yt:channelId>{CHANNEL}</yt:channelId>"
        f"<title>New &amp; improved</title><published>{PUBLISHED}</published></entry>"
        for vid in ids
    )
    return (
        '<feed xmlns="http://www.w3.org/2005/Atom" '
        'xmlns:yt="http://www.youtube.com/xml/schemas/2015">'
        f"<yt:channelId>{CHANNEL}</yt:channelId>{entries}</feed>"
    ).encode()


def http_error(status=503, retry_after=None):
    headers = Message()
    if retry_after is not None:
        headers["Retry-After"] = retry_after
    return urllib.error.HTTPError(feed.FEED_URL, status, "upstream error", headers, io.BytesIO())


class RefreshTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path = Path(self.temp.name) / "videos.json"
        self.old = {
            "channel": CHANNEL,
            "updated": "2026-12-18T00:00:00Z",
            "count": 1,
            "videos": [{
                "id": OLD_VIDEO,
                "title": "Existing video",
                "published": PUBLISHED,
                "thumb": f"https://i.ytimg.com/vi/{OLD_VIDEO}/hqdefault.jpg",
                "url": f"https://www.youtube.com/watch?v={OLD_VIDEO}",
            }],
        }
        self.path.write_text(json.dumps(self.old) + "\n", encoding="utf-8")
        self.original = self.path.read_bytes()

        for field, value in {"OUT_PATH": str(self.path), "CHANNEL_ID": CHANNEL,
                             "FEED_URL": "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL,
                             "MAX_VIDEOS": 12}.items():
            patcher = patch.object(feed, field, value)
            patcher.start()
            self.addCleanup(patcher.stop)
        patcher = patch.object(feed.time, "sleep")
        self.sleep = patcher.start()
        self.addCleanup(patcher.stop)
        patcher = patch.object(feed.urllib.request, "urlopen")
        self.urlopen = patcher.start()
        self.addCleanup(patcher.stop)
        patcher = patch.dict(feed.os.environ, {"GITHUB_ACTIONS": "true"})
        patcher.start()
        self.addCleanup(patcher.stop)

    def run_main(self):
        stdout, stderr = io.StringIO(), io.StringIO()
        with redirect_stdout(stdout), redirect_stderr(stderr):
            result = feed.main()
        self.stdout, self.stderr = stdout.getvalue(), stderr.getvalue()
        return result

    def assert_unchanged(self):
        self.assertEqual(self.path.read_bytes(), self.original)
        self.assertEqual(list(self.path.parent.iterdir()), [self.path])

    def assert_refreshed(self, ids):
        payload = json.loads(self.path.read_text(encoding="utf-8"))
        self.assertEqual(payload["channel"], CHANNEL)
        self.assertEqual(payload["count"], len(ids))
        self.assertEqual([v["id"] for v in payload["videos"]], ids)
        self.assertTrue(feed.valid_timestamp(payload["updated"]))
        self.assertNotEqual(payload["updated"], self.old["updated"])
        self.assertEqual(payload["videos"][0]["title"], "New & improved")
        self.assertEqual(payload["videos"][0]["url"], f"https://www.youtube.com/watch?v={ids[0]}")
        self.assertEqual(payload["videos"][0]["thumb"], f"https://i.ytimg.com/vi/{ids[0]}/hqdefault.jpg")
        self.assertEqual(list(self.path.parent.iterdir()), [self.path])

    def test_success_replaces_feed_and_preserves_schema(self):
        self.urlopen.return_value = io.BytesIO(rss(NEW_VIDEO, OLD_VIDEO))
        self.assertEqual(self.run_main(), 0)
        self.assert_refreshed([NEW_VIDEO, OLD_VIDEO])
        self.sleep.assert_not_called()
        self.assertEqual(self.urlopen.call_args.kwargs["timeout"], feed.REQUEST_TIMEOUT)

    def test_503_then_success(self):
        self.urlopen.side_effect = [http_error(), io.BytesIO(rss(NEW_VIDEO))]
        self.assertEqual(self.run_main(), 0)
        self.assert_refreshed([NEW_VIDEO])
        self.assertEqual(self.urlopen.call_count, 2)
        self.sleep.assert_called_once_with(2)

    def test_persistent_503_keeps_valid_feed_without_changing_timestamp(self):
        self.urlopen.side_effect = [http_error() for _ in range(feed.MAX_ATTEMPTS)]
        self.assertEqual(self.run_main(), 0)
        self.assert_unchanged()
        self.assertEqual(self.urlopen.call_count, feed.MAX_ATTEMPTS)
        self.assertEqual([c.args[0] for c in self.sleep.call_args_list], [2, 4, 8])
        self.assertIn("WARNING", self.stderr)
        self.assertIn("::warning::", self.stdout)

    def test_network_timeout_and_url_error_then_success(self):
        self.urlopen.side_effect = [
            TimeoutError("timeout"),
            urllib.error.URLError("temporary DNS failure"),
            io.BytesIO(rss(NEW_VIDEO)),
        ]
        self.assertEqual(self.run_main(), 0)
        self.assert_refreshed([NEW_VIDEO])
        self.assertEqual([c.args[0] for c in self.sleep.call_args_list], [2, 4])

    def test_retry_after_honored_within_budget(self):
        self.urlopen.side_effect = [http_error(429, "10"), io.BytesIO(rss(NEW_VIDEO))]
        self.assertEqual(self.run_main(), 0)
        self.assert_refreshed([NEW_VIDEO])
        self.sleep.assert_called_once_with(10)

    def test_retry_after_date(self):
        now = datetime(2026, 12, 21, 0, 0, tzinfo=timezone.utc)
        when = now + timedelta(seconds=15)
        with patch.object(feed, "datetime", wraps=datetime) as clock:
            clock.now.return_value = now
            delay = feed.retry_delay(1, format_datetime(when, usegmt=True))
        self.assertEqual(delay, 15)

    def test_retry_after_over_budget_does_not_sleep_or_retry_too_soon(self):
        self.urlopen.side_effect = http_error(503, "120")
        self.assertEqual(self.run_main(), 0)
        self.assert_unchanged()
        self.urlopen.assert_called_once()
        self.sleep.assert_not_called()
        self.assertIn("longer than the retry budget", self.stderr)

    def test_non_retryable_http_error_fails_without_touching_valid_feed(self):
        self.urlopen.side_effect = http_error(404)
        self.assertEqual(self.run_main(), 1)
        self.assert_unchanged()
        self.urlopen.assert_called_once()
        self.sleep.assert_not_called()

    def test_certificate_failure_is_not_masked_by_cache(self):
        self.urlopen.side_effect = urllib.error.URLError(ssl.SSLCertVerificationError("bad cert"))
        self.assertEqual(self.run_main(), 1)
        self.assert_unchanged()
        self.urlopen.assert_called_once()
        self.sleep.assert_not_called()

    def test_invalid_feeds_never_replace_valid_feed(self):
        malformed_entry = rss(NEW_VIDEO, OLD_VIDEO).replace(
            f"<yt:videoId>{OLD_VIDEO}</yt:videoId>".encode(), b""
        )
        for raw in (b"<feed", b"<html>error</html>", rss(), malformed_entry,
                    rss(NEW_VIDEO, NEW_VIDEO),
                    rss(NEW_VIDEO).replace(b"New &amp; improved", b" "),
                    rss(NEW_VIDEO).replace(f"<published>{PUBLISHED}</published>".encode(), b""),
                    rss(NEW_VIDEO).replace(PUBLISHED.encode(), b"invalid"),
                    rss(NEW_VIDEO).replace(CHANNEL.encode(), b"wrong-channel")):
            with self.subTest(raw=raw):
                self.urlopen.return_value = io.BytesIO(raw)
                self.assertEqual(self.run_main(), 0)
                self.assert_unchanged()
                self.assertIn("Invalid YouTube feed", self.stderr)

    def test_temporary_failure_without_cache_is_an_error(self):
        self.path.unlink()
        self.urlopen.side_effect = [http_error() for _ in range(feed.MAX_ATTEMPTS)]
        self.assertEqual(self.run_main(), 1)
        self.assertFalse(self.path.exists())
        self.assertIn("no valid existing feed", self.stderr)

    def test_temporary_failure_with_bad_cache_is_an_error_and_preserves_bytes(self):
        wrong_channel = copy.deepcopy(self.old)
        wrong_channel["channel"] = "other"
        wrong_count = copy.deepcopy(self.old)
        wrong_count["count"] = 2
        empty = copy.deepcopy(self.old)
        empty.update(count=0, videos=[])
        invalid_video = copy.deepcopy(self.old)
        invalid_video["videos"][0]["title"] = ""
        bad_url = copy.deepcopy(self.old)
        bad_url["videos"][0]["url"] = ""
        corrupt = [b"{", b"null", b"{}", b"\xff"] + [
            json.dumps(payload).encode()
            for payload in (wrong_channel, wrong_count, empty, invalid_video, bad_url)
        ]
        for raw in corrupt:
            with self.subTest(raw=raw):
                self.path.write_bytes(raw)
                self.urlopen.side_effect = [http_error() for _ in range(feed.MAX_ATTEMPTS)]
                self.assertEqual(self.run_main(), 1)
                self.assertEqual(self.path.read_bytes(), raw)

    def test_invalid_feed_without_cache_fails(self):
        self.path.unlink()
        self.urlopen.return_value = io.BytesIO(rss())
        self.assertEqual(self.run_main(), 1)
        self.assertFalse(self.path.exists())

    def test_success_can_bootstrap_missing_cache(self):
        self.path.unlink()
        self.urlopen.return_value = io.BytesIO(rss(NEW_VIDEO))
        self.assertEqual(self.run_main(), 0)
        self.assert_refreshed([NEW_VIDEO])

    def test_success_can_repair_invalid_cache(self):
        self.path.write_bytes(b"{")
        self.urlopen.return_value = io.BytesIO(rss(NEW_VIDEO))
        self.assertEqual(self.run_main(), 0)
        self.assert_refreshed([NEW_VIDEO])

    def test_max_videos_and_order_preserved(self):
        with patch.object(feed, "MAX_VIDEOS", 1):
            self.urlopen.return_value = io.BytesIO(rss(NEW_VIDEO, OLD_VIDEO))
            self.assertEqual(self.run_main(), 0)
        self.assert_refreshed([NEW_VIDEO])

    def test_invalid_max_videos_fails_without_fetching(self):
        with patch.object(feed, "MAX_VIDEOS", 0):
            self.assertEqual(self.run_main(), 1)
        self.urlopen.assert_not_called()
        self.assert_unchanged()

    def test_replace_failure_preserves_existing_bytes_and_cleans_temp_file(self):
        self.urlopen.return_value = io.BytesIO(rss(NEW_VIDEO))
        with patch.object(feed.os, "replace", side_effect=PermissionError("denied")):
            self.assertEqual(self.run_main(), 1)
        self.assert_unchanged()
        self.assertIn("Could not replace", self.stderr)


if __name__ == "__main__":
    unittest.main()
