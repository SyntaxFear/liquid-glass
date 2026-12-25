# after the phone run: the second demos (lab), dark desktop
while pgrep -f "runall.sh" >/dev/null; do sleep 3; done
ROOT=$1/lab bash runall2.sh labd > labd.txt 2>&1
