#!/usr/bin/env bash
# A judge's machine in the cloud: packages, the original beside this tree, one first picture. (Chromium is there already: never install browsers.)
set -e
cd "$(dirname "$0")/.."
pnpm install --frozen-lockfile > /dev/null
mkdir -p .work/out .work/trees
git cat-file -e 581f1af 2> /dev/null || git fetch -q --unshallow origin 2> /dev/null || git fetch -q origin 581f1af2263540e73761f977de39040ace2179f3
[ -d .work/trees/old ] || git worktree add -q --detach .work/trees/old 581f1af2263540e73761f977de39040ace2179f3
ln -sfn "$PWD/node_modules" .work/trees/old/node_modules
node .work/tools/eye.cjs main .work/out/first.png 1 700 glass-card-basic
