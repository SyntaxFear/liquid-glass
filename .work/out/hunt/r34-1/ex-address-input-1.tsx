'use client'

import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

const COLS = 13
const ROWS = 17

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Save with the fields empty: the caret goes to the first that a letter needs. The one that may be left empty
// says so. With `Atlantis` as the city the answer comes back under that field. Behind the form, only the Press
// demo's fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards
// the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[40rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassForm
        className="max-w-120"
        onSubmit={async (sent: Record<string, string>) => {
          await new Promise((done) => setTimeout(done, 900))
          if (sent['billing.city' satisfies `billing.${keyof GlassAddress}`].trim().toLowerCase() === 'atlantis') return { 'billing.city': 'No letter gets there any more.' }
        }}
      >
        <GlassAddressInput legend="Billing address" name="billing" autoComplete="billing" required defaultValue={{ country: 'GB' }} />
        <div className="flex items-center gap-4">
          <GlassFormMessage sent="Saved." className="ps-4" />
          <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
            Save
          </GlassFormSubmit>
        </div>
      </GlassForm>
    </div>
  )
}
