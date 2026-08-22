#!/usr/bin/env bash
#
# Rebuild the static site and publish it to GitHub Pages (gh-pages branch).
# Usage:  ./deploy.sh
#
# After it finishes, the live site updates within ~1 minute at:
#   https://yuto19910826.github.io/slownik-kaszubski/
#
set -euo pipefail
cd "$(dirname "$0")"

REPO_URL="https://github.com/Yuto19910826/slownik-kaszubski.git"

echo "▸ Building static site…"
npm run build

echo "▸ Publishing out/ to gh-pages…"
cd out
rm -rf .git
git init -q
git checkout -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date +%Y-%m-%d\ %H:%M)"
git push -f "$REPO_URL" gh-pages

echo "✓ Deployed → https://yuto19910826.github.io/slownik-kaszubski/"
