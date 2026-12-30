#!/bin/bash
cd /home/user/liquid-glass
timeout 110 node .work/tools/try.cjs main .work/out/hunt/r34-7/pics.cjs 2>&1 | grep -v ^PASS
python3 -c "
from PIL import Image
import glob
f=sorted(glob.glob('/home/user/liquid-glass/.work/out/hunt/r34-7/*.png'))
W=[Image.open(x).resize((600,467)) for x in f]
S=Image.new('RGB',(2400,467*((len(W)+3)//4)))
for i,w in enumerate(W): S.paste(w,((i%4)*600,(i//4)*467))
S.save('/tmp/r347.png')"; rm -f .work/out/hunt/r34-7/*.png
