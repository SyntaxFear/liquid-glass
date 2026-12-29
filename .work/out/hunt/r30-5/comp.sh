#!/bin/bash
# comp.sh <part …>: all frames with glass, light and dark, and without; one browser at a time
cd "$(dirname "$0")"
for P in "$@"; do
  export PART=$P
  FRAMES=Page,Popover GL=gl ./run.sh g g; FRAMES=Dialog GL=gl ./run.sh g g; FRAMES=Sheet GL=gl ./run.sh g g
  FRAMES=Page,Popover GL=gl THEME=dark ./run.sh g g; FRAMES=Dialog GL=gl THEME=dark ./run.sh g g; FRAMES=Sheet GL=gl THEME=dark ./run.sh g g
  mkdir -p gl; mv $P-*.png gl/
  FRAMES=Page,Popover,Dialog,Sheet GL=no ./run.sh g g; for f in $P-light-*.png; do mv $f gl/${f%.png}-plain.png; done
  echo "DONE $P"
done
