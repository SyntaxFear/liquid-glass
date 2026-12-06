import { useState } from 'react'

import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const parts = [
  { name: 'paper', label: 'Paper', at: '#fdf3e1' },
  { name: 'ribbon', label: 'Ribbon', at: '#ff8d28' },
  { name: 'ink', label: 'Ink', at: '#40231a' },
]

// `showValue={false}` leaves only the disc, for a row of settings. `onValueCommit` runs once a drop is let
// go: here it writes when the card was last saved. Each colour goes with the form under its field's name.
export default function Demo() {
  const [colors, setColors] = useState<Record<string, string>>(Object.fromEntries(parts.map(({ name, at }) => [name, at])))
  const [saved, setSaved] = useState(0)
  return (
    <form className="flex w-full max-w-lg flex-col items-center gap-8 sm:flex-row sm:gap-12">
      <div className="relative flex h-48 w-64 shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-3xl" style={{ backgroundColor: colors.paper, color: colors.ink }}>
        <span aria-hidden className="absolute inset-y-0 start-8 w-4" style={{ backgroundColor: colors.ribbon }} />
        <span className="ps-8 text-xl font-semibold">Mei turns forty</span>
        <span className="ps-8 text-sm font-medium">Saturday, 7 pm</span>
      </div>
      <div className="flex w-full max-w-56 flex-col gap-3">
        {parts.map(({ name, label }) => (
          <GlassField key={name} name={name} orientation="horizontal">
            <GlassFieldLabel>{label}</GlassFieldLabel>
            <GlassColorPicker showValue={false} chooseLabel={label} value={colors[name]} onValueChange={(next) => setColors((all) => ({ ...all, [name]: next }))} onValueCommit={() => setSaved((n) => n + 1)} />
          </GlassField>
        ))}
        <p aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {saved ? `Saved, ${saved === 1 ? 'once' : `${saved} times`}` : 'Nothing changed yet'}
        </p>
      </div>
    </form>
  )
}
