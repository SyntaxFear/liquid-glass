#!/bin/bash
# one.sh <scenes file> <script>: my scenes with another script
cd /home/user/liquid-glass; DIR=.work/out/hunt/r30-6 flock .work/out/hunt/r30-6/.lock timeout ${T:-110} node -e "require('./.work/tools/scenes.cjs').run(process.env.TREE||'main', ['$1'], require('./.work/out/hunt/r30-6/$2.cjs')).then(()=>process.exit(process.exitCode||0))" 2>&1 | grep -v 'PLUGIN_TIM\|Measured inside\|tailwindcss/vite\|rolldown.rs\|^$'
