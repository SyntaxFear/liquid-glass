cd /home/user/liquid-glass
D=".work/out/data"
node .work/tools/try.cjs data $D/last.cjs > $D/last.log 2>&1
rm -f .work/trees/data/src/docs/demos/zz-data-fixture.tsx; i=0; for g in "glass-table-basic glass-table-columns glass-table-stack" "glass-data-table-basic glass-data-table-detail" "glass-data-table-long glass-data-table-server" "glass-item-basic glass-item-card glass-item-sizes" "glass-description-list-basic glass-description-list-columns glass-description-list-edit" "glass-status-dot-basic glass-status-dot-count glass-status-dot-shapes" "glass-timeline-basic glass-timeline-days glass-timeline-row glass-timeline-sides" "glass-stat-basic glass-stat-glass glass-stat-sizes"; do i=$((i+1)); node .work/tools/shoot.cjs data $g > $D/shoot$i.log 2>&1; done
echo DONE > $D/done
