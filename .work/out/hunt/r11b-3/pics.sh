#!/bin/sh
cd "$(dirname "$0")"
GL=1 PROD=1 B=kanban T=light,dark S=sm C=5 W=270 H=1900 WAIT=9000 LIMIT=170 sh run.sh m1.cjs
GL=1 PROD=1 B=resizable T=light,dark S=sm C=4 W=360 H=2200 WAIT=9000 LIMIT=170 sh run.sh m1.cjs
GL=1 PROD=1 B=window T=light,dark S=sm C=4 W=400 H=2200 WAIT=9000 LIMIT=170 sh run.sh m1.cjs
GL=1 PROD=1 B=sidebar T=light,dark S=m C=5 W=300 H=2200 WAIT=9000 LIMIT=170 sh run.sh m1.cjs
GL=1 PROD=1 B=prose T=light,dark S=sm C=4 W=360 H=2200 WAIT=9000 LIMIT=170 sh run.sh m1.cjs
