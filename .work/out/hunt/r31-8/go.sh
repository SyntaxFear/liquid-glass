cd /home/user/liquid-glass
B="glass-button-group-basic,glass-button-group-split,glass-toolbar-basic,glass-floating-action-button-basic,glass-radial-menu-basic,glass-dynamic-island-basic,glass-tabs-basic
glass-menu-basic,glass-context-menu-basic,glass-menubar-basic,glass-select-basic,glass-combobox-basic,glass-popover-basic,glass-hover-card-basic
glass-date-picker-basic,glass-command-dialog,glass-date-reel-basic,glass-time-picker-basic,glass-time-picker-columns,glass-wheel-picker-basic,glass-duration-picker-basic
glass-number-input-basic,glass-multi-select-basic,glass-tags-input-suggestions,glass-control-center-popover,glass-user-menu-accounts,glass-card-stack-basic,glass-transfer-list-basic
glass-dialog-basic,glass-dialog-stack,glass-sheet-basic,glass-navbar-basic,glass-notification-center-basic,glass-wheel-picker-form,glass-org-chart-basic
glass-map-basic,glass-story-viewer-basic,glass-onboarding-checklist-basic,glass-icon-picker-basic,glass-otp-input-basic,glass-masked-input-basic,glass-cookie-consent-basic"
for D in $B; do for T in docs3 main; do D=$D T=$T TH=$1 timeout 170 node .work/tools/try.cjs $T .work/out/hunt/r31-8/demos.cjs 2>&1 | grep -v "ALL PASS"; done; done
echo DONE
