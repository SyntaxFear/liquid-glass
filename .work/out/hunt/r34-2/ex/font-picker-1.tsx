'use client'

import { useState } from 'react'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field: each font is written in itself, and so is the field once one is chosen. These are the
// fonts that most computers have; "mono" finds all of that kind.
export default function Demo() {
  const [font, setFont] = useState<string | null>('Georgia')
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex w-72 flex-col gap-6">
        <p className="h-16 truncate text-center text-4xl leading-16" style={{ fontFamily: font ? `${font}, var(--font-sans)` : undefined }}>
          Hello, glass
        </p>
        <GlassField name="font">
          <GlassFieldLabel>Font</GlassFieldLabel>
          <GlassFontPicker size="lg" value={font} onValueChange={setFont} clearLabel="Clear font" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
