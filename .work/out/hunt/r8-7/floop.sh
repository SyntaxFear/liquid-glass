cd /home/user/liquid-glass/.work/out/hunt/r8-7
for m in plain forced; do for i in $(seq 1 40); do MODE=$m timeout 115 node ../../../tools/try.cjs main foc.cjs > foc.log 2>&1; grep -q MORE foc.log || break; done; cp foc.log foc-$m.log; done
