#!/bin/bash
D=/home/user/liquid-glass/.work/out/hunt/r49-4; (bash $D/run.sh $2 > $D/$2.log 2>&1)& bash $D/run.sh $1; wait; echo "######## $2"; cat $D/$2.log
