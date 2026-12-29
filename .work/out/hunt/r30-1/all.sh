#!/bin/bash
# pictures of every part, one run after the other
cd "$(dirname "$0")"
for part in ${PARTS:-radial clock confetti transfer poll masonry tabs card radar candles battery drawing like gantt}; do
  PART=$part FRAMES=Popover THEMES=light GL=1,0 ./run.sh g > log-$part-a.txt 2>&1
  PART=$part FRAMES=Dialog,Sheet THEMES=dark GL=1 ./run.sh g > log-$part-b.txt 2>&1
  PART=$part FRAMES=Page THEMES=light,dark GL=1 MID=1 ./run.sh g > log-$part-c.txt 2>&1
done
echo done > all.done
