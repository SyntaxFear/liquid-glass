import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write a few lines: the glass stretches down to make room for each, and Send steps down with it.
// Press Send with the field empty: the field shakes and the message rises in under it, and Send
// makes room for it.
// Send is tinted glass in Apple's system blue, the one colour on the page.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws
// its own top and left line, fainter towards the edge.
export default function Demo() {
  const [sent, setSent] = useState(false)
  return (
    <div className="relative isolate flex min-h-[24rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <form
        className="flex w-80 max-w-full flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          setSent(true)
        }}
      >
        <GlassField name="note">
          <GlassFieldLabel>Note for the driver</GlassFieldLabel>
          <GlassTextarea required placeholder="The gate code, where to leave it…" className="w-full" onValueChange={() => setSent(false)} />
          <GlassFieldError match="valueMissing">Write a note first.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" material="tinted" className="self-end bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {sent ? 'Sent' : 'Send'}
        </GlassButton>
      </form>
    </div>
  )
}
