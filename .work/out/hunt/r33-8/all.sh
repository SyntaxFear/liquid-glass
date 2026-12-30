# all.sh <mode> <from> <to> <size>: the old demos in runs of <size>
cd /home/user/liquid-glass
for ((i=$2;i<$3;i+=$4)); do re=$(sed -n "$((i+1)),$((i+$4))p" /tmp/old.txt | paste -sd'|'); MODE=$1 ONLY="$re" DIR=.work/out/hunt/r33-8 timeout 170 node .work/tools/scenes.cjs main life 2>&1 | grep -vE '^PASS|^— ' | cut -c1-900; done
