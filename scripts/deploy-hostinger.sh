#!/usr/bin/env bash
# Build the site and publish dist/ to the `hostinger` branch.
# Hostinger (hPanel > Advanced > Git) pulls that branch into public_html.
# The branch holds only built files; source stays on master.
# Usage (from the prodentim folder):  bash scripts/deploy-hostinger.sh
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"

if [ -n "$(git status --porcelain)" ]; then
  echo "Working tree has uncommitted changes. Commit them on master first." >&2
  exit 1
fi

SRC_SHA="$(git rev-parse --short HEAD)"

npm run build
node scripts/qa.mjs

TMP="$(mktemp -d)"
trap 'git -C "$ROOT" worktree remove --force "$TMP" >/dev/null 2>&1 || true; rm -rf "$TMP"' EXIT

git fetch origin hostinger >/dev/null 2>&1 || true
if git show-ref --verify --quiet refs/remotes/origin/hostinger; then
  git worktree add -B hostinger "$TMP" origin/hostinger >/dev/null
else
  git worktree add --detach "$TMP" >/dev/null
  git -C "$TMP" checkout --orphan hostinger >/dev/null
fi

# Replace everything in the branch with the fresh build.
git -C "$TMP" rm -rqf --cached --ignore-unmatch . >/dev/null
find "$TMP" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R "$ROOT/dist/." "$TMP/"

git -C "$TMP" add -A
if git -C "$TMP" diff --cached --quiet; then
  echo "Build is identical to the hostinger branch. Nothing to deploy."
  exit 0
fi

git -C "$TMP" commit -q -m "Deploy build of master@$SRC_SHA"
git -C "$TMP" push origin hostinger
echo "Pushed hostinger branch (build of master@$SRC_SHA)."
