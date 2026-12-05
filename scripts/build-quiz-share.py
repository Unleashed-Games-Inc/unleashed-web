#!/usr/bin/env python3
"""Builds the shareable result links for the class quiz.

Each future class gets a tiny page at quiz/<class>-<calling>/ whose only job is to give a
pasted link a preview: the result card as the picture, the result as the title. A person who opens
the link is sent straight on to the quiz. The pages name a result, never a player.

  python3 scripts/build-quiz-share.py serve   receive the cards drawn by scripts/quiz-share-cards.js
  python3 scripts/build-quiz-share.py pages   write the pages from the received manifest

See scripts/quiz-share-cards.js for the full steps.
"""
import html
import json
import re
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CARDS = ROOT / "assets" / "quiz" / "share"      # the preview pictures, and the manifest beside them
SITE = "https://www.unleashedgames.com"
PORT = 8749                                     # must match SHARE_RECEIVER in quiz-share-cards.js
SAFE_NAME = re.compile(r"^[a-z]+-[a-z]+\.jpg$|^manifest\.json$")

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} | Haven Class Quiz</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Haven">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{image}">
<!-- People are sent on to the quiz. Link-preview crawlers do not run scripts, so they read the tags above. -->
<script>location.replace("../");</script>
<style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#0A0A0F;color:#E8E6E0;font-family:sans-serif;text-align:center}}a{{color:#E8C97A}}img{{max-width:min(92vw,600px);height:auto;display:block;margin:0 auto 1.2rem}}</style>
</head>
<body>
<main>
<img src="{image_rel}" alt="{alt}" width="1200" height="630">
<p><a href="../">Find your calling: take the Haven class quiz</a></p>
</main>
</body>
</html>
"""


class Receiver(BaseHTTPRequestHandler):
    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_POST(self):
        name = self.path.lstrip("/")
        if not SAFE_NAME.match(name):
            self.send_response(400)
            self._cors()
            self.end_headers()
            return
        body = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        CARDS.mkdir(parents=True, exist_ok=True)
        (CARDS / name).write_bytes(body)
        print("received", name, len(body), "bytes")
        self.send_response(200)
        self._cors()
        self.end_headers()

    def log_message(self, *args):
        pass


def serve():
    print("receiving cards on http://localhost:%d (Ctrl-C to stop)" % PORT)
    HTTPServer(("127.0.0.1", PORT), Receiver).serve_forever()


def pages():
    manifest = json.loads((CARDS / "manifest.json").read_text())
    for entry in manifest:
        slug = entry["slug"]
        if not (CARDS / (slug + ".jpg")).exists():
            sys.exit("missing card for " + slug)
        begins = ("an " if entry["today"][0] in "AEIOU" else "a ") + entry["today"]
        title = "My calling is the %s" % entry["calling"]
        desc = "A wielder of %s. Every %s begins as %s. Which Haven class are you? Find your calling." % (
            entry["element"], entry["calling"], begins)
        alt = "Haven class quiz result: the calling of %s, which begins as %s" % (entry["calling"], begins)
        out = ROOT / "quiz" / slug
        out.mkdir(parents=True, exist_ok=True)
        (out / "index.html").write_text(PAGE.format(
            title=html.escape(title), desc=html.escape(desc), alt=html.escape(alt),
            url="%s/quiz/%s/" % (SITE, slug),
            image="%s/assets/quiz/share/%s.jpg" % (SITE, slug),
            image_rel="../../assets/quiz/share/%s.jpg" % slug))
    print("wrote", len(manifest), "pages")


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else ""
    if mode == "serve":
        serve()
    elif mode == "pages":
        pages()
    else:
        sys.exit(__doc__)
