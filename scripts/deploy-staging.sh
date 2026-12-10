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
# One-time setup (run inside this repo)
#   1. npx netlify-cli login             # browser OAuth
#   2. npx netlify-cli link   (or init)  # pick or create the staging site;
#                                         # writes .netlify/state.json (gitignored)
#   After that, just run this script — it deploys to the linked site.
#
# Usage
#   scripts/deploy-staging.sh
#
# To target a specific site without linking, set its API ID:
#   STAGING_SITE_ID=<site-api-id> scripts/deploy-staging.sh
#
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# Normally empty: the deploy uses the site linked via `netlify link`
# (.netlify/state.json). Set it only to override that target.
STAGING_SITE_ID="${STAGING_SITE_ID:-}"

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
  --exclude '.netlify' \
  "$REPO_ROOT"/ "$BUILD_DIR"/

# Keep staging out of search results. These two files are staging-only — they
# live here, not in the repo, so production (which serves its own robots.txt)
# stays fully crawlable.
printf '/*\n  X-Robots-Tag: noindex, nofollow\n' > "$BUILD_DIR/_headers"
printf 'User-agent: *\nDisallow: /\n'            > "$BUILD_DIR/robots.txt"

# --prod publishes to the site's main URL. Requires `netlify login` plus a linked
# site (or STAGING_SITE_ID). If neither is set up, the CLI prints what to do.
if [ -n "$STAGING_SITE_ID" ]; then
  echo "→ Deploying to Netlify (production), site $STAGING_SITE_ID"
  npx --yes netlify-cli@latest deploy --dir="$BUILD_DIR" --prod --site="$STAGING_SITE_ID"
else
  echo "→ Deploying to the linked Netlify site (production)"
  npx --yes netlify-cli@latest deploy --dir="$BUILD_DIR" --prod
fi

echo "✓ Staging updated."
