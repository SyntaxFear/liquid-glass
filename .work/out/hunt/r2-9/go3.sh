cd /home/user/liquid-glass/.work/out/hunt/r2-9
while pgrep -f "bash go2.sh" >/dev/null; do sleep 2; done
for t in dark light; do export TH=$t
for i in glass-select-basic,glass-combobox-basic,glass-multi-select-basic,glass-date-picker-basic,glass-time-picker-basic,glass-color-picker-basic glass-phone-input-basic,glass-popover-basic,glass-dropdown-menu-basic,glass-menu-basic,glass-split-button-basic,glass-popconfirm-basic glass-menubar-basic,glass-navigation-menu-basic,glass-emoji-picker-basic,glass-search-basic,glass-filters-basic,glass-date-range-picker-basic glass-context-menu-basic,glass-tooltip-basic,glass-hover-card-basic,glass-toast-basic,glass-toolbar-basic,glass-prompt-input-basic,glass-breadcrumb-fold; do IDS=$i timeout 420 node ../../../tools/try.cjs main open.cjs; done
BIG=1 H=900 IDS=glass-dialog-basic,glass-sheet-basic timeout 420 node ../../../tools/try.cjs main open.cjs
BIG=1 H=900 IDS=glass-command-dialog,glass-tour-basic timeout 420 node ../../../tools/try.cjs main open.cjs
done
