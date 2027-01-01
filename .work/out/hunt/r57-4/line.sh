#!/bin/bash
# line.sh slug [A] [B]
echo "$1 A=${2:-0} B=${3:-0}" >> /home/user/liquid-glass/.work/out/hunt/r57-4/progress.txt
/home/user/liquid-glass/.work/tools/status.sh r57 36
