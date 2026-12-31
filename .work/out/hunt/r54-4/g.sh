#!/bin/bash
# g.sh <app> <theme>: in real glass
cd /home/user/liquid-glass/.work/out/hunt/r54-4; cp glass.cjs $1g.cjs; sed "s/export function App/export function App/" $1.tsx > $1g.tsx; sed -i "s#\${W}/App#\${W}g/App#" $1g.cjs; WAIT=60000 APP=$1 THEME=$2 PROD=1 ./run.sh $1g 2>&1 | cut -c1-300; python3 sheet.py z$1$2 2 900 $(ls z$1${2:0:1}[0-9].png | sed 's/.png//')
