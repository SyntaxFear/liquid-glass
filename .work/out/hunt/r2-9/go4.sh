cd /home/user/liquid-glass/.work/out/hunt/r2-9
while pgrep -f "bash go3.sh" >/dev/null; do sleep 2; done
N=1 IDS=glass-button-clear,glass-button-tinted,glass-button-group-basic,glass-toggle-basic,glass-toggle-group-basic,glass-split-button-basic,glass-copy-button-basic,glass-floating-action-button-basic,glass-voice-input-basic timeout 420 node ../../../tools/try.cjs main press.cjs
N=2 IDS=glass-pagination-basic,glass-stepper-basic,glass-carousel-basic,glass-sidebar-basic,glass-empty-state-basic,glass-scroll-area-strip,glass-select-basic,glass-menubar-basic,glass-navigation-menu-basic,glass-toolbar-basic timeout 420 node ../../../tools/try.cjs main press.cjs
N=3 IDS=glass-form-basic,glass-image-cropper-basic,glass-lightbox-actions,glass-accordion-basic,glass-item-card,glass-data-table-basic,glass-breadcrumb-glass,glass-tour-basic,glass-video-player-basic timeout 420 node ../../../tools/try.cjs main press.cjs
