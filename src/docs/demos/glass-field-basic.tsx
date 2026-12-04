import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Continue with the fields empty: each one that is wrong shakes and says so under itself, and
// what is below makes room. Put it right and the message goes. The label, the hint and the message
// are tied to the input: a press on the label puts the caret in it.
// Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every cell
// draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [saved, setSaved] = useState(false)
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
      <form
        className="flex w-full max-w-lg flex-col gap-5"
        onInput={() => setSaved(false)}
        onSubmit={(event) => {
          event.preventDefault()
          setSaved(true)
        }}
      >
        <GlassFieldRow>
          <GlassField name="first">
            <GlassFieldLabel>First name</GlassFieldLabel>
            <GlassInput required autoComplete="given-name" clearable={false} className="w-full" />
            <GlassFieldError match="valueMissing">Enter your first name.</GlassFieldError>
          </GlassField>
          <GlassField name="middle">
            <GlassFieldLabel optional="Optional">Middle name</GlassFieldLabel>
            <GlassInput autoComplete="additional-name" clearable={false} className="w-full" />
          </GlassField>
        </GlassFieldRow>
        <GlassField name="email">
          <GlassFieldLabel>Email</GlassFieldLabel>
          <GlassInput type="email" required autoComplete="email" placeholder="you@example.com" className="w-full" clearLabel="Clear email" />
          <GlassFieldHint>The boarding pass goes here.</GlassFieldHint>
          <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
          <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" material="tinted" className="self-end bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {saved ? 'Saved' : 'Continue'}
        </GlassButton>
      </form>
    </div>
  )
}
