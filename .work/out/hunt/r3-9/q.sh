cd /home/user/liquid-glass/.work/out/hunt/r3-9
run(){ timeout 118 node my.cjs main $1 >> $2 2>&1; }
export O='[{"nogl":true},{"nogl":true,"key":true,"reduced":true}]'
for i in glass-dropdown-menu-basic,glass-select-basic,glass-popover-basic,glass-popconfirm-basic,glass-dialog-basic,glass-sheet-basic glass-color-picker-basic,glass-emoji-picker-basic,glass-menu-options,glass-combobox-basic,glass-lightbox-basic,glass-command-dialog glass-popconfirm-rows,glass-date-picker-basic,glass-time-picker-basic,glass-phone-input-basic,glass-floating-action-button-basic,glass-table-of-contents-pill; do IDS=$i run t4.cjs pop.txt; done
export O='[{}]'
for i in glass-select-basic,glass-popover-basic glass-popconfirm-basic,glass-dialog-basic glass-sheet-basic,glass-floating-action-button-basic glass-color-picker-basic,glass-menu-options glass-popconfirm-rows,glass-lightbox-basic; do IDS=$i run t4.cjs pop.txt; done
echo DONE >> pop.txt; rm -f PAUSE
