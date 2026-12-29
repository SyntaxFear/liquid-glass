cd /home/user/liquid-glass; H=.work/out/hunt/r30-7
while ! grep -q '^END' $H/rest.log; do sleep 3; done
for k in longHot longFont longMenu; do M=gl-light,gl-dark $H/chain.sh pic $k; done; echo END2
