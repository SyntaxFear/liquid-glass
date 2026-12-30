'use client'

import { useState } from 'react'

import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'

const COLS = 13
const ROWS = 7
/** Fainter towards the edge. */
const fade = (x: number, y: number) => Math.max(0, 1 - Math.hypot((x - 6) / 7, (y - 3) / 4))

// Test numbers of payment providers, which belong to nobody. Empty the field and write one: the number is
// grouped as you go, says whose it is, and hands the caret on. Try 3782 822463 10005, whose code has four
// digits, or 5555 5555 5555 4444. The lines give the clear glass something to bend.
export default function Demo() {
  const [complete, setComplete] = useState(true)
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl flex-col items-center justify-center gap-3 overflow-hidden">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCardInput aria-label="Card number" defaultValue={{ number: '4242424242424242', expiry: '12/34', cvc: '123' }} onValueChange={(_, details) => setComplete(details.complete)} />
      <p aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
        {complete ? 'Complete' : 'Not complete yet'}
      </p>
    </div>
  )
}
