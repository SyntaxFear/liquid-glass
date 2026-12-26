#!/usr/bin/env bash
# After a fresh clone, once: everything the tests and the hunts of .work/ need. The repo must lie at /home/user/liquid-glass (the paths in the tools are absolute).
set -e
cd "$(dirname "$0")/.."; R=$PWD
[ "$R" = /home/user/liquid-glass ] || echo "NOTE: the tools expect /home/user/liquid-glass, and this is $R"
command -v pnpm > /dev/null || npm i -g pnpm
pnpm install --frozen-lockfile
for d in lint axe; do (cd .work/deps/$d && npm install --no-audit --no-fund > /dev/null); done
git cat-file -e 581f1af 2> /dev/null || git fetch -q --unshallow origin || true
mkdir -p .work/trees .work/out/every
add() { [ -e .work/trees/$1/package.json ] || { git worktree add -q $3 .work/trees/$1 $2; ln -sfn "$R/node_modules" .work/trees/$1/node_modules; }; }
add old 581f1af2263540e73761f977de39040ace2179f3 --detach            # the original kit
add o8 "$(git log --format=%H --grep='^The skill.s reference follows Calendar, Slide to Confirm and Status Dot' -1)" --detach   # before round 10
add docs3 HEAD "-B fix-docs3"                                        # the copy that is built and fully checked
ln -sfn ../../node_modules .work/gallery/node_modules
ln -sfn ../../zod node_modules/.pnpm/node_modules/zod          # (Where the scenes of the forms look for it.)
echo "Next: node .work/tools/typing.cjs main   (55 of 55 must pass)"
echo "For the comparison with the original, once: for th in light dark; do for i in 0 1; do node .work/tools/all.cjs old old \$th \$i/2; done; done"
