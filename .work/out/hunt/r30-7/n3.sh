cd /home/user/liquid-glass; H=.work/out/hunt/r30-7
while ! grep -q '^END3' $H/n2.log; do sleep 3; done
bash $H/demos.sh calculator-field; bash $H/demos.sh weather-card-glass; echo END4
