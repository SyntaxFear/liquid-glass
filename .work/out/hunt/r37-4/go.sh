cd /home/user/liquid-glass; export DIR=.work/out/hunt/r37-4; f=$(mktemp); timeout 100 node .work/tools/scenes.cjs main ${S:-school} > $f 2>&1; tail -${N:-60} $f | cut -c1-${C:-700}
