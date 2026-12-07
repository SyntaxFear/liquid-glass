import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the title: the glass comes in round the letters, and none of them moves. Write, and Enter saves it,
// Escape puts back what there was. The line under it is one of its own, and may be empty.
// Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own
// top and left line, fainter towards the edge.
export default function Demo() {
  const [name, setName] = useState('Weekend in Lisbon')
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex w-80 max-w-full flex-col gap-3">
        <GlassEditableText as="h2" label="Trip name" required value={name} onSave={setName} className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white" />
        <GlassEditableText as="p" label="Description" placeholder="Add a description" defaultValue="Four days, two trams, one long lunch." className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-400" />
      </div>
    </div>
  )
}
