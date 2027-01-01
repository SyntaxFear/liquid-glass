#!/bin/bash
# s.sh <app> <prefix> <cols> <w>: run (env), then a sheet of the pictures
cd "$(dirname "$0")"; rm -f $2[0-9]*.png; ./run.sh $1 | cut -c1-480; python3 sheet.py S$2 $3 $4 $(ls $2[0-9]*.png 2>/dev/null | sed 's/.png//' | sort -V)
