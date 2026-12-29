#!/bin/bash
# part.sh <part …>: each part through the frames, wide and on a phone, one run after another
cd /home/user/liquid-glass/.work/out/hunt/r29-2
for P in "$@"; do export PARTS=$P; echo "== $P"; FRAMES=Bar,InBar,Sheet,Dialog,Accordion,Collapsible,Popover,Resizable,Area,Form WIDTH=1000 ./run.sh frames; FRAMES=Carousel,Sidebar,Table,Card WIDTH=1000 ./run.sh frames;  FRAMES=Sheet,Dialog,Popover,Accordion,Carousel,Sidebar,Table,Form WIDTH=390 ./run.sh frames; done
