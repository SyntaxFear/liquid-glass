while [ ! -f done2 ]; do sleep 2; done
bash w.sh v2 dbl.cjs dbl-v2b.log
export GL=1
TAG=after bash w.sh v2 quick.cjs quick-v2.log
TAG=before bash w.sh main quick.cjs quick-main.log
touch done3
