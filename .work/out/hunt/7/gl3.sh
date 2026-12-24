cd /home/user/liquid-glass/.work
for k in 1 2 3 4; do TH=light DPR=2 D=glass-data-table-basic,glass-breadcrumb-fold,glass-scroll-area-strip,glass-event-calendar-month,glass-avatar-glass,glass-resizable-panels-basic,glass-prompt-input-basic,glass-tree-view-checkboxes timeout 600 node tools/try.cjs main out/hunt/7/gl.cjs | tail -3; done
