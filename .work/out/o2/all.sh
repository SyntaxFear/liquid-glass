for w in "$@"; do for t in main:before o2:after; do T=${t#*:} W=$w timeout 115 node run.cjs ${t%:*} pics.cjs | grep -v "waiting\|ALL"; done; done; echo done
