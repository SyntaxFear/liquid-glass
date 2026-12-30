#!/bin/bash
# look.sh a|b demos : light first, dark second, then a montage
cd /home/user/liquid-glass/.work/out/hunt/r36-6; mkdir -p L D
if [ $1 = L ]; then GL=1 N=2 C=plain,turned ONLY=$2 ./run.sh dem | tail -3; mv *.png L/; else THEME=dark GL=1 N=2 C=plain,turned ONLY=$2 ./run.sh dem | tail -3; mv *.png D/
python3 -c "
from PIL import Image
import sys
rows=[]
for d in '$2'.split(','):
  a=Image.open('L/%s.png'%d);b=Image.open('D/%s.png'%d);r=Image.new('RGB',(a.width+b.width,max(a.height,b.height)));r.paste(a,(0,0));r.paste(b,(a.width,0));rows.append(r)
o=Image.new('RGB',(max(r.width for r in rows),sum(r.height for r in rows)));y=0
for r in rows:o.paste(r,(0,y));y+=r.height
o.save('v1.png')"; rm -r L D; fi
