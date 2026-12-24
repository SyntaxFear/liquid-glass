import { useState } from 'react'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
const q = new URLSearchParams(location.search)
const LAY: Record<string, string> = { gap: 'flex flex-col gap-4', none: 'flex flex-col', grid: 'grid gap-4', space: 'space-y-4', block: '', row: 'flex items-start gap-4', wrap: 'flex flex-wrap items-start gap-4', rev: 'flex flex-col-reverse gap-4', grid2: 'grid grid-cols-2 gap-4' }
export default function S() {
  const lay = q.get('lay') ?? 'gap'
  const [open, set] = useState<Record<string, boolean>>(q.get('shut') ? {} : { a: true, b: true, c: true, d: true })
  ;(window as any).fold = (o: Record<string, boolean>) => set((w) => ({ ...w, ...o }))
  const w = /row|wrap/.test(lay) ? 'w-44' : ''
  return (
    <div className="mx-auto max-w-3xl p-6">
      <div id="col" className={LAY[lay]}>
        {q.get('first') && <p id="top" className="h-6">First</p>}
        {['a', 'b', 'c', 'd'].map((k, i) => (
          <GlassAlert key={k} id={k} tone={(['red', 'blue', 'green', 'orange'] as const)[i]} title={'Alert ' + k} dismissible open={!!open[k]} onOpenChange={(o) => set((x) => ({ ...x, [k]: o }))} className={w}>
            Some words that say a little more{i % 2 ? ', and then a good deal more than that so that it takes two lines of the page in here' : ''}.
          </GlassAlert>
        ))}
        {!q.get('bare') && <p id="after" className="h-6">After them</p>}
      </div>
      <p id="under" className="h-6">Under the column</p>
    </div>
  )
}
