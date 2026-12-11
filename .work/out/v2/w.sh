# w.sh <tree> <script> <log>: one run, in the background
timeout 600 node run.cjs $1 $2 > $3 2>&1
