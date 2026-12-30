#!/bin/bash
# run.sh <tsx names> <cjs name>
cd /home/user/liquid-glass
export DIR=.work/out/hunt/r32-6; timeout ${T:-110} node -e "require('./.work/tools/scenes.cjs').run(process.env.TREE||'main','$1'.split(','),require('./.work/out/hunt/r32-6/$2.cjs')).then(()=>process.exit(process.exitCode||0))" 2>&1 | grep -v 'PLUGIN_TIM\|Measured inside\|tailwindcss/vite\|rolldown.rs\|^$' | grep -v "╭\|│\|╰\|╯\|^    at " | cut -c1-900
