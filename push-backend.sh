#!/usr/bin/env bash
set -euo pipefail

# push-backend.sh
# Safely push the `backend/` folder as the root of a new Git repo on the remote you provide.
# Usage: ./push-backend.sh <git-remote-url> [branch]
# Example: ./push-backend.sh git@github.com:garpsan9090/android-backend-server.git main

if [ "$#" -lt 1 ]; then
  echo "Usage: $0 <git-remote-url> [branch]"
  exit 1
fi

REMOTE_URL="$1"
BRANCH="${2:-main}"
ROOT_DIR="$(pwd)"
BACKEND_DIR="$ROOT_DIR/backend"

if [ ! -d "$BACKEND_DIR" ]; then
  echo "Error: backend directory not found at $BACKEND_DIR"
  exit 1
fi

echo "Preparing temporary repo for backend..."
TMPDIR=$(mktemp -d)
cp -R "$BACKEND_DIR" "$TMPDIR/repo"
cd "$TMPDIR/repo"

# Ensure local secrets are ignored and not committed
if [ -f ".env.local" ]; then
  git rm --cached .env.local >/dev/null 2>&1 || true
fi
echo ".env.local" >> .gitignore

git init
git add .
git commit -m "Initial backend push" || true
git branch -M "$BRANCH"
git remote add origin "$REMOTE_URL"

echo "Pushing to $REMOTE_URL (branch: $BRANCH). Make sure you are authenticated (SSH key or gh auth login)."
git push -u origin "$BRANCH"

echo "Push complete. Temporary working copy is at: $TMPDIR/repo"
echo "Remove the temp folder if you don't need it: rm -rf $TMPDIR"

echo "IMPORTANT: If you pasted any tokens in chat earlier, revoke them now via GitHub → Settings → Developer settings → Personal access tokens."
