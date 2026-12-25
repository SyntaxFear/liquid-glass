import { startTransition, useEffect, useRef, useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { formatGradient, GlassGradientPanel, GlassGradientPicker, parseGradient } from '@/components/liquid-glass/glass-gradient-picker'

type W = Window & { said?: string[]; use?: (o: object) => void; ref?: HTMLElement | null; sent?: string[]; heard?: string[]; put?: (v: string | undefined) => void; parse?: typeof parseGradient; format?: typeof formatGradient }
const w = () => window as W
const say = (who: string) => (value: string) => void (w().said ??= []).push(`${who}${value}`)
const RB = 'linear-gradient(90deg, #ff0000 0%, #0000ff 100%)'
const PRESETS = ['linear-gradient(red, blue)', { value: 'radial-gradient(circle, #ffffff, #000000)', label: 'Lamp' }, 'no gradient', 'conic-gradient(red, lime, blue, red)']

export const Basic = () => <GlassGradientPicker aria-label="Cover" />
export const Many = () => (
  <div className="flex flex-wrap items-center gap-3">
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <GlassGradientPicker key={size} size={size} aria-label={size} />
    ))}
    <GlassGradientPicker aria-label="Disc" showValue={false} defaultValue="conic-gradient(red, lime, blue, red)" />
    <GlassGradientPicker aria-label="Off" disabled defaultValue="radial-gradient(#fff, #000)" />
    <GlassGradientPanel aria-label="Pane" presets={PRESETS} className="w-full" />
    <GlassGradientPanel aria-label="Off pane" disabled presets={PRESETS} />
  </div>
)
export const Long = () => (
  <GlassGradientPanel
    aria-label="Eight"
    className="w-60"
    typeNames={{ linear: 'Geradlinig verlaufend', radial: 'Kreisförmig', conic: 'Kegelförmig' }}
    defaultValue={`linear-gradient(359.5deg, ${Array.from({ length: 12 }, (_, i) => `hsl(${i * 30} 90% 50% / 0.5)`).join()})`}
  />
)

/** Everything can be changed from the outside, and what it says is written down. */
export function Driven() {
  const [more, use] = useState<object>({})
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    Object.assign(w(), { use, said: [], sent: [], heard: [], parse: parseGradient, format: formatGradient })
    w().ref = ref.current
  }, [])
  return (
    <form
      onSubmit={(event) => (event.preventDefault(), void w().sent!.push(new URLSearchParams(new FormData(event.currentTarget) as never).toString()))}
      onInput={(event) => void ((event.target as HTMLInputElement).name && w().heard?.push('input'))}
    >
      <GlassGradientPanel ref={ref} id="mine" data-mine="" style={{ marginTop: 7 }} className="self-start" aria-label="Cover" name="cover" defaultValue={RB} onValueChange={say('')} onValueCommit={say('!')} {...more} />
      <button type="reset">Reset</button>
      <button>Send</button>
    </form>
  )
}
/** Parents that refuse, answer late, or keep no order. */
function Parents({ how }: { how: string }) {
  const [value, setValue] = useState<string | undefined>(RB)
  useEffect(() => void Object.assign(w(), { said: [], put: setValue }), [])
  return (
    <GlassGradientPanel
      aria-label="Cover"
      value={value}
      onValueCommit={say('!')}
      onValueChange={(next) => {
        say('')(next)
        if (how === 'late') setTimeout(() => setValue(next), 150)
        if (how === 'slow') startTransition(() => setValue(next))
      }}
    />
  )
}
export const Late = () => <Parents how="late" />
export const Slow = () => <Parents how="slow" />
export const Refuses = () => <Parents how="no" />
export const Narrow = () => (
  <div className="flex flex-col gap-4">
    <div style={{ width: 200 }}>
      <GlassGradientPanel aria-label="Narrow" />
    </div>
    <div id="small" style={{ width: 160 }}>
      <GlassGradientPicker aria-label="Long word" typeNames={{ linear: 'Geradlinig verlaufend', radial: 'Kreis', conic: 'Kegel' }} />
    </div>
  </div>
)
export const Fields = () => (
  <form>
    <GlassField name="cover">
      <GlassFieldLabel>Cover</GlassFieldLabel>
      <GlassGradientPicker className="w-full" onValueChange={say('F')} onValueCommit={say('!')} presets={PRESETS} />
    </GlassField>
    <GlassField disabled>
      <GlassFieldLabel>Off by its field</GlassFieldLabel>
      <GlassGradientPicker />
    </GlassField>
    <fieldset id="set">
      <GlassGradientPanel aria-label="In a set" onValueChange={say('S')} />
    </fieldset>
  </form>
)
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>Cover</GlassDialogTitle>
      <GlassGradientPicker aria-label="Cover" onValueChange={say('')} />
    </GlassDialogContent>
  </GlassDialog>
)
export const InPage = () => (
  <div>
    <GlassGradientPanel aria-label="Cover" defaultValue={RB} onValueChange={say('')} onValueCommit={say('!')} />
    <div className="h-[2000px]" />
  </div>
)
