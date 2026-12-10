#!/usr/bin/env bash
#
# Refresh the private Netlify staging site with the current working tree.
#
# Staging is for internal review of unreleased work (e.g. machine-drafted
# localization before native-speaker sign-off). It publishes a CLEAN copy of
# the site only — no .git, CI config, editor files, or the server-side Apps
# Script source — and turns OFF search indexing, so staging never leaks into
# Google. It does NOT touch production (GitHub Pages).
#
# One-time setup
#   1. Claim the staging site to your Netlify account (ask Netlify's drop link),
#      then grab its API ID from Site settings → General → Site ID.
#   2. Log in once:  npx netlify-cli login
#
# Usage
#   scripts/deploy-staging.sh
#
# The target site. Override with an env var if you ever recreate it:
#   STAGING_SITE_ID=xxxxxxxx-xxxx-... scripts/deploy-staging.sh
#
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
STAGING_SITE_ID="${STAGING_SITE_ID:-3091fcc2-b60b-4529-9b7a-2dc5346dd37e}"

BUILD_DIR="$(mktemp -d)"
trap 'rm -rf "$BUILD_DIR"' EXIT

echo "→ Building a clean copy of the site from $REPO_ROOT"
rsync -a \
  --exclude '.git' \
  --exclude '.github' \
  --exclude '.claude' \
  --exclude '.DS_Store' \
  --exclude 'scripts' \
  --exclude 'README.md' \
  --exclude '.gitignore' \
  --exclude 'CNAME' \
  "$REPO_ROOT"/ "$BUILD_DIR"/

# Keep staging out of search results. These two files are staging-only — they
# live here, not in the repo, so production (which serves its own robots.txt)
# stays fully crawlable.
printf '/*\n  X-Robots-Tag: noindex, nofollow\n' > "$BUILD_DIR/_headers"
printf 'User-agent: *\nDisallow: /\n'            > "$BUILD_DIR/robots.txt"

echo "→ Deploying to Netlify staging site $STAGING_SITE_ID"
# Requires `npx netlify-cli login` once. --prod publishes to the site's main URL.
# (If the site isn't linked/claimed yet, the CLI will tell you to log in.)
npx --yes netlify-cli@latest deploy --dir="$BUILD_DIR" --site="$STAGING_SITE_ID" --prod

echo "✓ Staging updated."
