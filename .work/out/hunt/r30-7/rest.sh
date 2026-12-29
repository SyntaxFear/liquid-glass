cd /home/user/liquid-glass; H=.work/out/hunt/r30-7
while pgrep -f "$H/all.sh" >/dev/null; do sleep 3; done
for f in Page Dialog; do for k in masked font calc viewer controls dock hot; do ls $H/sheet-$k$f*.png >/dev/null 2>&1 || { echo "== $k$f"; $H/chain.sh pic $k$f; }; done; done
for W in dock controls hot scan; do echo "== nest $W"; W=$W DIR=$H timeout 110 node .work/tools/scenes.cjs main nest 2>&1 | grep -v waiting; done
for P in controls dock hot scan weather; do echo "== b $P"; for A in ,submit close,gone; do P=$P F=Page,Dialog ACT=$A DIR=$H timeout 110 node .work/tools/scenes.cjs main b 2>&1 | grep -v waiting; done; done
for d in masked-input-basic masked-input-kinds masked-input-form calculator-basic calculator-field calculator-tape weather-card-basic weather-card-glass font-picker-basic $(grep -o "'\(barcode-scanner\|hotspot\|viewer-360\|control-center\|dock\|font-picker\)-[a-z]*'" $H/demo.cjs | tr -d "'" | sort -u | grep -v font-picker-basic); do echo "== demo $d"; bash $H/demos.sh $d; done
echo END
