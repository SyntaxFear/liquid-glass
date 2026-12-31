#!/bin/bash
# prints a component's page and file header
f=/home/user/liquid-glass/src/docs/content.ts
n=$(grep -nE "slug: ['\"]$1['\"]" $f | head -1 | cut -d: -f1)
awk -v s=$n 'NR>=s && NR>s && /^    slug: /{exit} NR>=s' $f | cut -c1-2500
