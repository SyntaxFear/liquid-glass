#!/bin/bash
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r25-1; T=$1; S=$2
timeout 170 node .work/tools/$T.cjs main $([ $T = try ] && echo $DIR/$S.cjs || echo $S)
