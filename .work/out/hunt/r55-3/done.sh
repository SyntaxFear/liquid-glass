#!/bin/bash
echo "$1 A=${2:-0} B=${3:-0}" >> /home/user/liquid-glass/.work/out/hunt/r55-3/progress.txt
cd /home/user/liquid-glass && bash .work/tools/status.sh r55 34
