#!/bin/bash
# both.sh <slug> <part>: the frames side by side (gl/both.png) and the demos (gl/ld.png)
cd "$(dirname "$0")"; ./j.sh $2; cd gl; python3 ../stack.py ld.png demo-$1-light*.png demo-$1-dark*.png
python3 -c "
from PIL import Image
a=[Image.open(f'$2-{n}.png').convert('RGB') for n in ('PagePopover','DialogSheet')]
o=Image.new('RGB',(sum(i.width for i in a)+20,max(i.height for i in a)),'red'); x=0
for i in a: o.paste(i,(x,0)); x+=i.width+20
o.save('both.png')"
