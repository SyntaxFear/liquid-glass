cd /home/user/liquid-glass; o=.work/out/feedback
s() { n=$1; shift; node .work/tools/shoot.cjs feedback "$@" > $o/sh$n.log 2>&1; }
( node .work/tools/try.cjs feedback $o/t2.cjs > $o/t2.log 2>&1
  s 3 glass-skeleton-basic glass-skeleton-glass glass-skeleton-shapes glass-spinner-basic glass-spinner-drop glass-spinner-sizes progress progress-colors ) &
( s 2 glass-empty-state-basic glass-empty-state-kinds glass-empty-state-small glass-collapsible-basic glass-collapsible-button glass-collapsible-read-more
  s 4 glass-top-loading-bar-basic glass-top-loading-bar-known glass-progress-circle-basic glass-progress-circle-rings glass-progress-circle-sizes glass-separator-basic glass-separator-glass glass-separator-list ) &
wait; touch $o/done
