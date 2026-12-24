"""Offline regression tests; no live YouTube requests or sleeps."""
import io
import json
import ssl
import tempfile
import unittest
import urllib.error
from contextlib import redirect_stderr, redirect_stdout
from datetime import datetime, timedelta, timezone
from email.utils import format_datetime
from pathlib import Path
from unittest.mock import patch

from scripts import update_youtube_feed as feed

CHANNEL = "UC2Oql-KGdR_DFOON-tVIPBQ"
OLD, NEW = "AAAAAAAAAAA", "BBBBBBBBBBB"
PUBLISHED = "2026-12-03T00:42:20+00:00"


def rss(*ids, root_channel=CHANNEL.removeprefix("UC")):
    entries = "".join(
        f"<entry><yt:videoId>{vid}</yt:videoId><yt:channelId>{CHANNEL}</yt:channelId>"
        f"<title>New &amp; improved</title>"
        f"<published>{PUBLISHED}</published></entry>" for vid in ids
    )
    return (f'<feed xmlns="{feed.NS["a"]}" xmlns:yt="{feed.NS["yt"]}">'
            f"<yt:channelId>{root_channel}</yt:channelId>{entries}</feed>").encode()


def http_error(status=503, retry_after=None):
    headers = {"Retry-After": retry_after} if retry_after is not None else {}
    return urllib.error.HTTPError(feed.FEED_URL, status, "upstream error", headers, io.BytesIO())


class RefreshTests(unittest.TestCase):
    def setUp(self):
        self.path = Path(self.enterContext(tempfile.TemporaryDirectory())) / "videos.json"
        self.enterContext(patch.multiple(feed, OUT_PATH=str(self.path), CHANNEL_ID=CHANNEL, MAX_VIDEOS=12))
        self.urlopen = self.enterContext(patch.object(feed.urllib.request, "urlopen"))
        self.sleep = self.enterContext(patch.object(feed.time, "sleep"))
        self.enterContext(patch.dict(feed.os.environ, {"GITHUB_ACTIONS": "true"}))
        self.stdout = self.enterContext(redirect_stdout(io.StringIO()))
        self.enterContext(redirect_stderr(io.StringIO()))
        self.cache = {
            "channel": CHANNEL, "count": 1,
            "updated": (datetime.now(timezone.utc) - timedelta(hours=1)).isoformat(),
            "videos": [{"id": OLD, "title": "Existing video", "published": PUBLISHED,
                        "url": f"https://www.youtube.com/watch?v={OLD}",
                        "thumb": f"https://i.ytimg.com/vi/{OLD}/hqdefault.jpg"}],
        }
        self.original = json.dumps(self.cache).encode()
        self.path.write_bytes(self.original)

    def test_success_updates_schema_and_limits_results(self):
        for existing, root_channel in ((self.original, CHANNEL), (b"{", CHANNEL[2:]), (None, CHANNEL[2:])):
            with self.subTest(existing=existing, root_channel=root_channel), patch.object(feed, "MAX_VIDEOS", 1):
                if existing is None:
                    self.path.unlink()
                else:
                    self.path.write_bytes(existing)
                self.urlopen.return_value = io.BytesIO(rss(NEW, OLD, root_channel=root_channel))
                self.assertEqual(feed.main(), 0)
                data = json.loads(self.path.read_bytes())
                self.assertEqual((data["channel"], data["count"]), (CHANNEL, 1))
                self.assertNotEqual(data["updated"], self.cache["updated"])
                self.assertEqual(data["videos"], [{"id": NEW, "title": "New & improved",
                    "published": PUBLISHED, "thumb": f"https://i.ytimg.com/vi/{NEW}/hqdefault.jpg",
                    "url": f"https://www.youtube.com/watch?v={NEW}"}])

    def test_transient_failures_recover_and_honor_retry_after(self):
        self.urlopen.side_effect = [http_error(), TimeoutError("timeout"),
                                    http_error(429, "12"), io.BytesIO(rss(NEW))]
        self.assertEqual(feed.main(), 0)
        self.assertEqual(self.urlopen.call_count, 4)
        self.assertEqual([call.args[0] for call in self.sleep.call_args_list], [2, 4, 12])
        self.assertEqual(json.loads(self.path.read_bytes())["videos"][0]["id"], NEW)
        self.urlopen.reset_mock(side_effect=True)
        self.sleep.reset_mock()
        self.urlopen.side_effect = [urllib.error.URLError("temporary DNS failure"), io.BytesIO(rss(OLD))]
        self.assertEqual(feed.main(), 0)
        self.sleep.assert_called_once_with(2)
        self.assertEqual(json.loads(self.path.read_bytes())["videos"][0]["id"], OLD)

    def test_exhausted_retries_preserve_recent_cache(self):
        self.urlopen.side_effect = [http_error() for _ in range(4)]
        self.assertEqual(feed.main(), 0)
        self.assertEqual(self.urlopen.call_count, 4)
        self.assertEqual([call.args[0] for call in self.sleep.call_args_list], [2, 4, 8])
        self.assertEqual(self.path.read_bytes(), self.original)
        self.assertIn("::warning::", self.stdout.getvalue())

    def test_long_retry_after_does_not_wait_or_retry_early(self):
        for header in ("120", format_datetime(datetime.now(timezone.utc) + timedelta(minutes=2), usegmt=True)):
            with self.subTest(header=header):
                self.urlopen.reset_mock(side_effect=True)
                self.urlopen.side_effect = http_error(503, header)
                self.assertEqual(feed.main(), 0)
                self.urlopen.assert_called_once()
                self.sleep.assert_not_called()
                self.assertEqual(self.path.read_bytes(), self.original)

    def test_invalid_responses_preserve_recent_cache(self):
        for response in (b"<feed", b"<html>error</html>", rss(), rss(NEW, NEW),
                         rss(NEW, OLD).replace(OLD.encode(), b""), rss(NEW).replace(PUBLISHED.encode(), b"bad"),
                         rss(NEW, root_channel="wrong-channel"),
                         rss(NEW).replace(CHANNEL.encode(), b"wrong-channel")):
            with self.subTest(response=response):
                self.urlopen.return_value = io.BytesIO(response)
                self.assertEqual(feed.main(), 0)
                self.assertEqual(self.path.read_bytes(), self.original)

    def test_missing_invalid_or_stale_cache_fails_without_writing(self):
        stale = dict(self.cache, updated=(datetime.now(timezone.utc) - timedelta(hours=25)).isoformat())
        invalid = dict(self.cache, count=0, videos=[])
        wrong_channel = dict(self.cache, channel="other")
        for raw in (None, b"{", b"null", json.dumps(stale).encode(), json.dumps(invalid).encode(),
                    json.dumps(wrong_channel).encode()):
            with self.subTest(raw=raw):
                if raw is None:
                    self.path.unlink(missing_ok=True)
                else:
                    self.path.write_bytes(raw)
                self.urlopen.side_effect = [http_error() for _ in range(4)]
                self.assertEqual(feed.main(), 1)
                self.assertEqual(self.path.read_bytes() if self.path.exists() else None, raw)
                self.urlopen.side_effect = None
                self.urlopen.return_value = io.BytesIO(rss())
                self.assertEqual(feed.main(), 1)
                self.assertEqual(self.path.read_bytes() if self.path.exists() else None, raw)

    def test_permanent_errors_fail_without_retry(self):
        for error in (http_error(404), urllib.error.URLError(ssl.SSLCertVerificationError("bad cert"))):
            with self.subTest(error=error):
                self.urlopen.reset_mock(side_effect=True)
                self.urlopen.side_effect = error
                self.assertEqual(feed.main(), 1)
                self.urlopen.assert_called_once()
                self.sleep.assert_not_called()
                self.assertEqual(self.path.read_bytes(), self.original)
        self.urlopen.reset_mock(side_effect=True)
        with patch.object(feed, "MAX_VIDEOS", 0):
            self.assertEqual(feed.main(), 1)
        self.urlopen.assert_not_called()
        self.assertEqual(self.path.read_bytes(), self.original)

    def test_atomic_replace_failure_preserves_old_file(self):
        self.urlopen.return_value = io.BytesIO(rss(NEW))
        with patch.object(feed.os, "replace", side_effect=PermissionError("denied")):
            with self.assertRaises(PermissionError):
                feed.main()
        self.assertEqual(self.path.read_bytes(), self.original)
        self.assertEqual(list(self.path.parent.iterdir()), [self.path])


if __name__ == "__main__":
    unittest.main()
