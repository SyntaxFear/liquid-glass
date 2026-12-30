'use client'

import { useState } from 'react'

import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const CITIES: GlassWorldClockCity[] = [{ timeZone: 'America/New_York' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Asia/Tokyo' }]

// What time it is now, there. The digits roll as each minute begins; the menu behind the dots, or a swipe
// on a phone, takes a place off the list.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [cities, setCities] = useState(CITIES)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassWorldClock aria-label="Our offices" cities={cities} onRemove={(gone) => setCities((all) => all.filter((city) => city !== gone))} className="w-96 max-w-full" />
    </div>
  )
}
