cd "$(dirname "$0")"
LITE=1 MAX=12 LIM=420000 ./loop.sh ../../../ids.txt light.jsonl > light.log 2>&1
NOGL=1 RED=1 MAX=7 ./loop.sh ../../../ids.txt red.jsonl > red.log 2>&1
MAX=4 LIM=420000 ./loop.sh ../../../ids.txt gl.jsonl > gl.log 2>&1
