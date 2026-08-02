#!/usr/bin/env bash
set -euo pipefail

OWNER="${1:-}"
REPO="${2:-nano-vllm-interactive-guide}"

if [[ -z "$OWNER" ]]; then
  echo "Usage: bash scripts/publish-github.sh YOUR_GITHUB_USERNAME [REPO_NAME]" >&2
  exit 1
fi
if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI (gh) is required: https://cli.github.com/" >&2
  exit 1
fi
if ! gh auth status >/dev/null 2>&1; then
  echo "Run: gh auth login" >&2
  exit 1
fi

if [[ ! -d .git ]]; then
  git init
  git branch -M main
fi

git config user.name >/dev/null 2>&1 || git config user.name "$OWNER"
git config user.email >/dev/null 2>&1 || git config user.email "$OWNER@users.noreply.github.com"

git add .
if ! git diff --cached --quiet; then
  git commit -m "feat: publish nano-vLLM interactive guide"
fi

if ! gh repo view "$OWNER/$REPO" >/dev/null 2>&1; then
  gh repo create "$OWNER/$REPO" --public --source=. --remote=origin --push
else
  if ! git remote get-url origin >/dev/null 2>&1; then
    git remote add origin "https://github.com/$OWNER/$REPO.git"
  fi
  git push -u origin main
fi

echo
printf 'Repository: https://github.com/%s/%s\n' "$OWNER" "$REPO"
printf 'Pages:      https://%s.github.io/%s/\n' "$OWNER" "$REPO"
echo "Open Settings → Pages and select GitHub Actions if it is not already selected."
