while [ ! -f done1 ]; do sleep 2; done
export GL=1
T=after bash w.sh v2 shots.cjs gl-v2.log
T=before bash w.sh main shots.cjs gl-main.log
THEME=light T=after N=R4.5,R4.6 bash w.sh v2 shots.cjs gl-light.log
unset GL
TAG=before bash w.sh main esc2.cjs esc2-main.log
TAG=after bash w.sh v2 esc2.cjs esc2-v2.log
export GL=1
TAG=before bash w.sh main toast.cjs t9-main.log
TAG=after bash w.sh v2 toast.cjs t9-v2.log
TAG=before bash w.sh main tall.cjs tall-main.log
TAG=after bash w.sh v2 tall.cjs tall-gl.log
touch done2
