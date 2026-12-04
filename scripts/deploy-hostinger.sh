#!/usr/bin/env bash
# Build the site, copy dist/ into site-build/ on master, commit and push master.
# Only one branch (master) exists. On the Hostinger server, run:
#   cd ~/prodentum-site && git remote set-branches origin master && git fetch origin && git checkout -f -B master origin/master && cp -a site-build/. ~/domains/us-prodentimofficial.com/public_html/
# Usage (from the prodentim folder):  bash scripts/deploy-hostinger.sh
set -euo pipefail

cd "$(dirname "$0")/.."

if [ "$(git rev-parse --abbrev-ref HEAD)" != "master" ]; then
  echo "Switch to master first." >&2
  exit 1
fi
if [ -n "$(git status --porcelain)" ]; then
  echo "Working tree has uncommitted changes. Commit them on master first." >&2
  exit 1
fi

SRC_SHA="$(git rev-parse --short HEAD)"

npm run build
node scripts/qa.mjs

rm -rf site-build
cp -R dist site-build

git add -A site-build
if git diff --cached --quiet; then
  echo "site-build/ already matches this build. Nothing to deploy."
else
  git commit -q -m "Deploy build of master@$SRC_SHA"
  echo "Committed site-build/ (build of master@$SRC_SHA)."
fi
git push origin master
echo "Pushed master. Now run the server command shown at the top of this script."
