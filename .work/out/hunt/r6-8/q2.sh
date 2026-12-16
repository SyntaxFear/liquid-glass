timeout 1500 node toast.cjs > toast.txt 2>&1; timeout 1500 node dt.cjs > dt.txt 2>&1
ONLY=card,message-scroller,skeleton,stat,tour N=1 bash runall.sh ph > ph2.txt 2>&1
(ROOT=$1/van/dist timeout 2400 node van.cjs g; echo FIN) > van2.txt 2>&1
N=1 bash runall.sh dk > dk.txt 2>&1
ROOT=$1/lab bash runall2.sh labd > labd.txt 2>&1
