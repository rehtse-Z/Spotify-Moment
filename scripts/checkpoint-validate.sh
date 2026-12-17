#!/bin/bash
set -euo pipefail
candidate=$1
destination=$2
snapshot=$(mktemp -d)
trap 'rm -rf "$snapshot"' EXIT
root=$(git rev-parse --show-toplevel)
cd "$root"
export GIT_INDEX_FILE="$snapshot/index"
git read-tree HEAD
git add -A --pathspec-from-file="$candidate"
tree=$(git write-tree)
unset GIT_INDEX_FILE
mkdir "$snapshot/site"
git archive "$tree" | tar -xf - -C "$snapshot/site"
cd "$snapshot/site"
if cmp -s package-lock.json "$root/package-lock.json" &&
   cmp -s package-lock.json "$root/node_modules/.package-lock.json"; then
  ln -s "$root/node_modules" node_modules
elif cmp -s package-lock.json "$root/package-lock.json" &&
     cmp -s package-lock.json "$root/node_modules/.checkpoint-package-lock"; then
  ln -s "$root/node_modules" node_modules
else
  npm ci --no-audit --no-fund
fi
npm run build
npm run build:dialkit
for output in dist dist-dialkit; do
  if find "$output" -type f \( -iname '*phonic*' -o -name '*.otf' -o -name '*.ttf' -o -name '.env*' \) | grep -q .; then
    echo "Restricted file found in $output" >&2
    exit 1
  fi
  node scripts/checkpoint-fonts.cjs "$output"
  node scripts/checkpoint-browser.cjs "$output"
done
printf '%s\n' "$tree" > "$destination"
