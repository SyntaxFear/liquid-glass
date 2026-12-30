'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const first = ['Ana', 'Kwame', 'Yuki', 'Mateo', 'Lucía', 'Noah', 'Amara', 'Ivo', 'Leila', 'Tom', 'Priya']
const last = ['Beridze', 'Mensah', 'Tanaka', 'Silva', 'Serrano', 'Berg', 'Okafor', 'Novak', 'Haddad', 'Reed', 'Nair', 'Larsen', 'Costa']
const guests = Array.from({ length: 100_000 }, (_, i) => ({ id: i + 1, name: `${first[i % 11]} ${last[i % 13]}` }))
const number = new Intl.NumberFormat('en-US')

// A hundred thousand guests, and a dozen rows in the page. Take hold of the bar and pull it through all
// of them, or press Last: it is there at once. Press a row: it stays chosen wherever one goes.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [list] = useState(createVirtualListController)
  const [chosen, setChosen] = useState(3)
  return (
    <div className="relative isolate flex min-h-[29rem] w-full max-w-xl flex-col items-center justify-center gap-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassVirtualList aria-label="Guests" items={guests} itemKey={(guest) => guest.id} estimatedSize={48} controller={list} className="h-80 w-full max-w-sm">
        {({ id, name }) => (
          <GlassItem media={<GlassAvatar name={name} size="sm" aria-hidden />} title={name} meta={number.format(id)} selected={id === chosen} onClick={() => setChosen(id)} />
        )}
      </GlassVirtualList>
      <div className="flex gap-2">
        <GlassSoftButton onClick={() => list.scrollTo(0)}>First</GlassSoftButton>
        <GlassSoftButton onClick={() => list.scrollTo(chosen - 1, { align: 'center' })}>Chosen</GlassSoftButton>
        <GlassSoftButton onClick={() => list.scrollTo(guests.length - 1)}>Last</GlassSoftButton>
      </div>
    </div>
  )
}
