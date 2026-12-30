'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const notes = [
  'The hut is open, and there is wood for the stove.',
  'Snow above two thousand metres. Take the lower way round the lake, the bridge at the falls is closed until Friday.',
  'Water at the spring is good again.',
  'Two walkers have asked for a guide on Sunday. They have good boots, one rope between them, and would like to be back at the car park before it is dark.',
]
const PAGE = 20
const MOST = 100
const page = (from: number) => Array.from({ length: PAGE }, (_, i) => ({ id: from + i, title: `Report ${from + i + 1}`, text: notes[(from + i) % notes.length] }))

// Reports of one line and of four. Scroll on: before one is at the end, the next twenty are on their
// way, and the spinner turns until they are here. After a hundred there are no more.
export default function Demo() {
  const [reports, setReports] = useState(() => page(0))
  const more = () =>
    new Promise<void>((done) => {
      setTimeout(() => {
        setReports((all) => (all.length < MOST ? [...all, ...page(all.length)] : all))
        done()
      }, 900)
    })
  return (
    <GlassCard className="w-full max-w-sm p-1.5">
      <GlassVirtualList variant="bare" aria-label="Reports" items={reports} itemKey={(report) => report.id} onReachEnd={reports.length < MOST ? more : undefined} loadingLabel="Loading more reports" className="h-80 rounded-[22px]" contentClassName="p-0">
        {({ title, text }) => <GlassItem title={title} description={text} />}
      </GlassVirtualList>
    </GlassCard>
  )
}
