#!/usr/bin/env bash
# Once in a new machine: the repo's packages, the browsers, and a first picture that proves the glass is drawn.
set -e
cd "$(dirname "$0")/.."
command -v pnpm > /dev/null || { corepack enable 2> /dev/null; command -v pnpm > /dev/null || npm i -g pnpm; }
pnpm install --frozen-lockfile
(cd .work && npm install --no-audit --no-fund && { npx playwright install --with-deps chromium webkit firefox || npx playwright install chromium; })
ln -sfn ../../node_modules .work/gallery/node_modules
mkdir -p .work/out
node .work/tools/eye.cjs main .work/out/first.png 2 700 glass-card-basic glass-tabs-basic
echo "look at .work/out/first.png: the glass must bend what is behind it. Flat panels mean that WebGL2 is not there"
