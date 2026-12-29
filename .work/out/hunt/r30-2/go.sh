#!/bin/bash
# go.sh <script> : one run, its output kept in $D/log.txt
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r30-2; S=$1; [ -n "$2" ] && cp $DIR/$2 $DIR/$S.cjs
timeout 110 node .work/tools/scenes.cjs main $S > $DIR/log.txt 2>&1; echo "exit $?" >> $DIR/log.txt; tail -${N:-60} $DIR/log.txt | cut -c1-420
