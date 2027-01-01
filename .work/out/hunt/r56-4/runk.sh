#!/bin/bash
# runk.sh <app> <part> <cols> <w>
cd "$(dirname "$0")"; P=k${1:0:2}$2; rm -f $P[0-9]*.png; APP=$1 PART=$2 TEST=keys ./run.sh $1 | cut -c1-420; python3 sheet.py S$P ${3:-4} ${4:-480} $(ls $P[0-9]*.png | sed 's/.png//' | sort -V)
