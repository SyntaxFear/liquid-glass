cd /home/user/liquid-glass; O=.work/out/hunt/r35-4/ssr.tsx; echo "import { PARTS } from './parts'" > $O
i=0; for f in src/docs/demos/glass-{equalizer,stopwatch,magnifier,pricing-table,footer,radar-chart,wheel-picker,ticket,bento-grid,lock-screen,storage-meter,booking-slots,transfer-list,calculator,product-card}-*.tsx; do n=$(basename $f .tsx); i=$((i+1)); v=D_$(echo $n | sed 's/glass-//;s/-/_/g'); echo "import X$i from '@/docs/demos/$n'
export const $v = () => <main className=\"p-4\"><X$i /></main>" >> $O; done
for k in equalizer stopwatch magnifier pricing compare footer radar wheel wheels ticket bento storage booking transfer calculator product lock; do echo "export const P_$k = () => <main className=\"p-4\">{PARTS['$k']}</main>" >> $O; done
