for a in 0 30 60 90 120 150 180 210; do timeout 400 node /home/user/liquid-glass/.work/out/hunt/r26-8/sweep.cjs $a $((a+30)) s$a; done
