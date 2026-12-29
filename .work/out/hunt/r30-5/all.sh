#!/bin/bash
cd "$(dirname "$0")"
./one.sh scatter-plot "" Read
./one.sh share-sheet "" Share
./one.sh user-menu user User
./one.sh language-switcher language Lang
./one.sh workspace-switcher workspace Space
./one.sh duration-picker duration Fields,Shuts
./one.sh sankey-chart sankey ""
./one.sh card-stack stack Stack
./one.sh comment-thread talk Talk
./one.sh icon-picker icon ""
./comp.sh iconpanel
./one.sh testimonial testimonial ""
./one.sh spotlight-card spotlight ""
./one.sh shortcut-recorder recorder ""
./one.sh quick-look look Look
./one.sh time-zone-picker zone ""
echo ALLDONE
