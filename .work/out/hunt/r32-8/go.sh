cd /home/user/liquid-glass; N=$1
B="glass-button-group-basic,glass-toolbar-basic,glass-floating-action-button-basic,glass-radial-menu-basic,glass-dynamic-island-basic,glass-menu-basic
glass-context-menu-basic,glass-select-basic,glass-combobox-basic,glass-popover-basic,glass-date-picker-basic,glass-time-picker-basic
glass-multi-select-basic,glass-control-center-popover,glass-user-menu-accounts,glass-card-stack-basic,glass-transfer-list-basic,glass-speed-dial-basic
glass-dialog-basic,glass-sheet-basic,glass-navbar-basic,glass-notification-center-basic,glass-org-chart-basic,glass-cookie-consent-basic
glass-map-basic,glass-onboarding-checklist-basic,glass-icon-picker-basic,glass-icon-picker-panel,glass-otp-input-basic,glass-masked-input-basic
glass-calculator-basic,glass-pricing-table-basic,glass-masonry-grid-basic,glass-page-header-basic,glass-radar-chart-basic,glass-leaderboard-basic"
echo "$B" | sed -n "$N"p | while read G; do for T in docs3 main; do D=$G T=$T TH=dark timeout 110 node .work/tools/try.cjs $T .work/out/hunt/r32-8/demos.cjs 2>&1 | grep -v "ALL PASS\|waiting"; done; done
