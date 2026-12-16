while [ ! -f done3 ]; do sleep 2; done
export GL=1
TAG=before bash w.sh main toast.cjs t9-main.log
TAG=after bash w.sh v2 toast.cjs t9-v2.log
TAG=before bash w.sh main tall.cjs tall-main.log
TAG=after bash w.sh v2 tall.cjs tall-gl.log
touch done4
