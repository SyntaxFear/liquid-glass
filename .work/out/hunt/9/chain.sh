cd /home/user/liquid-glass/.work/out/hunt/9
until grep -q DONE bg3.log; do sleep 2; done
T=../../../tools/try.cjs
timeout 280 node $T main $PWD/feel.cjs | grep -v waiting
timeout 100 node $T main $PWD/fill.cjs | grep -v waiting
KIND=forced OUT=forced1 IDS="checkbox radio-group switch range-slider glass-button-clear glass-toggle-basic glass-toggle-group-basic glass-tabs-basic glass-tab-bar-basic glass-pagination-basic glass-stepper-basic glass-chip-basic glass-listbox-basic glass-calendar-basic glass-choice-card-basic glass-tree-view-basic" timeout 200 node $T main $PWD/pics.cjs | grep -v waiting
KIND=forced OUT=forced2 IDS="progress glass-progress-circle-basic glass-rating-basic glass-status-dot-basic glass-avatar-group-basic glass-badge-basic glass-separator-basic glass-skeleton-basic glass-input-basic glass-otp-input-basic glass-message-basic glass-kanban-basic glass-event-calendar-basic glass-chart-basic glass-sidebar-basic glass-knob-basic" timeout 200 node $T main $PWD/pics.cjs | grep -v waiting
KIND=print OUT=print1 IDS="checkbox glass-button-clear glass-tabs-basic glass-calendar-basic glass-progress-circle-basic glass-table-basic glass-number-ticker-basic glass-stat-basic glass-timeline-basic glass-typography-basic glass-qr-code-basic glass-chart-basic glass-carousel-vertical glass-code-block-basic glass-message-basic glass-marquee-basic" timeout 200 node $T main $PWD/pics.cjs | grep -v waiting
timeout 200 node $T main $PWD/lock.cjs > lock.txt
echo ALLDONE
