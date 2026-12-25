R="timeout 1000 node run.cjs main"
FS=32 PHONE=1 MAX=600000 $R big.cjs > big32.txt 2>&1
ALL=1 OUT=all THEME=dark MAX=900000 $R axe.cjs > axe-all.txt 2>&1
I=glass-floating-window-basic,glass-navbar-basic,glass-action-bar-basic,glass-toolbar-basic,glass-aspect-ratio-basic,glass-compare-slider-basic,glass-video-player-basic,glass-marker-basic,glass-card-basic,glass-banner-basic,glass-chip-basic,glass-badge-basic,glass-tabs-basic,glass-tab-bar-basic,glass-context-menu-basic,glass-event-calendar-basic
for t in light dark; do IDS=$I THEME=$t GL=1 OUT=gl2-$t MAX=600000 $R con.cjs > con-gl2-$t.txt 2>&1; done
echo done > c3.done
