#!/bin/bash
# hooks.sh <main|tree>: React's rules of hooks over the whole kit (no hook in a condition, a loop or after a return)
S=/home/user/liquid-glass/.work/deps/lint; [ -d $S/node_modules ] || (cd $S && npm install --no-audit --no-fund >/dev/null); T=/home/user/liquid-glass; [ "$1" = main ] || T=$T/.work/trees/$1
rm -rf $S/kit; cp -r $T/src/components/liquid-glass $S/kit; cd $S; node_modules/.bin/eslint kit | grep -E "^/|rules-of-hooks" | grep -B1 "rules-of-hooks" | cut -c1-160; [ "${PIPESTATUS[0]}" = 0 ] && echo HOOKS PASS
