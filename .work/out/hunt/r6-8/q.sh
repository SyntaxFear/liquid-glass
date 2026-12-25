while pgrep -f "runall.sh" >/dev/null; do sleep 2; done
(ROOT=$1/van/dist timeout 900 node van.cjs n; ROOT=$1/van/dist timeout 900 node van.cjs g; echo FIN) > van.txt 2>&1
timeout 500 node toast.cjs > toast.txt 2>&1; timeout 500 node dt.cjs > dt.txt 2>&1
N=99 bash runall.sh dk > dk.txt 2>&1
ROOT=$1/lab bash runall2.sh labd > labd.txt 2>&1
