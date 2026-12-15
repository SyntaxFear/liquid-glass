sleep 60
for h in dialog popover sheet hover modeless; do
 for k in dialog,sheet,popover,hover,tooltip,menu date,range,time,color,emoji,emojiChild confirm,confirmChild,command,lightbox,select,combobox; do H=$h K=$k timeout 170 node lab.cjs main nest.cjs > n-$h-${k%%,*}.txt 2>&1; done; done
