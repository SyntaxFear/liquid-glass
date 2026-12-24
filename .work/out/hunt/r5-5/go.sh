# go.sh <extra> <script> <out> [trees]
cd $(dirname $0); for t in ${4:-main before}; do echo "== $t"; EXTRA=$1 PROD=${PROD-1} timeout 900 node lab.cjs $t $PWD/$2; done > $3 2>&1
