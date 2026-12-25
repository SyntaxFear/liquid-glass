#!/bin/bash
# merge.sh <tree> "<message>"
cd /home/user/liquid-glass; T=.work/trees/$1
rm -rf $T/src/docs/demos/zz-*; git -C $T add -A src AGENTS.md README.md
git -C $T commit -qm "$2

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01UuDfqeUeuZByHcfp1jpZoo"
git -C $T show --stat --format=%s | tail -1
# (Nothing after a conflict but its repair.)
git merge -q --no-edit fix-$1 2>&1 | grep -i conflict
git diff --name-only --diff-filter=U


