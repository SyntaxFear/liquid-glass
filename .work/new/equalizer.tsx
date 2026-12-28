import { startTransition, useEffect, useRef, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

type W = Window & { said?: string[]; use?: (o: object) => void; ref?: HTMLElement | null; sent?: string[]; theirs?: string[]; heard?: string[]; put?: (v: number[] | undefined) => void }
const w = () => window as W
const say = (who: string) => (value: number[]) => void (w().said ??= []).push(`${who}${value.join()}`)
const THREE = ['Low', 'Mid', 'High']

export const Basic = () => <GlassEqualizer aria-label="Equalizer" defaultValue={[5, 3, -1, -3, 1, 4]} />
export const Many = () => (
  <div className="flex flex-col gap-4">
    <GlassEqualizer aria-label="Up only" bands={THREE} min={0} max={1} step={0.01} format={{ style: 'percent' }} defaultValue={[0.2, 0.5, 1]} curve={false} />
    <GlassEqualizer aria-label="Off" disabled className="w-40" bands={THREE} showValue={false} />
    <GlassEqualizer aria-label="Read" readOnly className="h-48 w-full" color="#e0457b" defaultValue={[12, -12]} />
  </div>
)
export const Empty = () => <GlassEqualizer aria-label="None" bands={[]} />
export const Long = () => (
  <div className="flex flex-col gap-4">
    <GlassEqualizer aria-label="Thirty-one" className="w-full" bands={Array.from({ length: 31 }, (_, i) => `${20 * (i + 1)}`)} defaultValue={Array.from({ length: 31 }, (_, i) => Math.round(Math.sin(i / 3) * 9))} />
    <GlassEqualizer aria-label="Words" className="w-56" bands={['Donaudampfschifffahrt', 'The narrow passage', 'Air']} max={1e6} format={{ style: 'currency', currency: 'USD' }} defaultValue={[1e6, 5e5, 0]} />
  </div>
)

/** Everything can be changed from the outside, and what it says is written down. */
export function Driven() {
  const [more, use] = useState<object>({})
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    Object.assign(w(), { use, said: [], theirs: [], sent: [], heard: [] })
    w().ref = ref.current
  }, [])
  return (
    <form
      onSubmit={(event) => (event.preventDefault(), void w().sent!.push(new URLSearchParams(new FormData(event.currentTarget) as never).toString()))}
      onInput={() => w().heard?.push('input')}
      ref={(form) => {
        const hear = () => void w().heard?.push('change')
        form?.addEventListener('change', hear)
        return () => form?.removeEventListener('change', hear)
      }}
    >
      <input aria-label="before" className="w-20" />
      <GlassEqualizer
        ref={ref}
        id="mine"
        data-mine=""
        style={{ marginTop: 7 }}
        className="self-start"
        aria-label="Equalizer"
        name="eq"
        bands={THREE}
        defaultValue={[4, 0, -4]}
        onValueChange={say('')}
        onValueCommit={say('!')}
        onPointerDown={() => w().theirs!.push('down')}
        {...more}
      />
      <input aria-label="after" className="w-20" />
      <button type="reset">Reset</button>
      <button>Send</button>
    </form>
  )
}
/** Parents that refuse, answer late, round, and clear. */
function Parents({ how }: { how: string }) {
  const [value, setValue] = useState<number[] | undefined>([0, 0, 0])
  useEffect(() => void Object.assign(w(), { said: [], put: setValue }), [])
  return (
    <GlassEqualizer
      aria-label="Equalizer"
      bands={THREE}
      value={value}
      onValueCommit={say('!')}
      onValueChange={(next) => {
        say('')(next)
        if (how === 'late') setTimeout(() => setValue(next), 150)
        if (how === 'slow') startTransition(() => setValue(next))
        if (how === 'fours') setValue(next.map((n) => Math.round(n / 4) * 4))
      }}
    />
  )
}
export const Late = () => <Parents how="late" />
export const Slow = () => <Parents how="slow" />
export const Refuses = () => <Parents how="no" />
export const Fours = () => <Parents how="fours" />
export const Fields = () => (
  <form>
    <GlassField name="gain">
      <GlassFieldLabel>Your sound</GlassFieldLabel>
      <GlassEqualizer bands={THREE} />
      <GlassFieldHint>In decibels</GlassFieldHint>
    </GlassField>
    <GlassField disabled>
      <GlassFieldLabel>Off by its field</GlassFieldLabel>
      <GlassEqualizer bands={THREE} onValueChange={say('')} />
    </GlassField>
    <fieldset disabled>
      <GlassEqualizer aria-label="In a set" bands={THREE} onValueChange={say('')} />
    </fieldset>
  </form>
)
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>Sound</GlassDialogTitle>
      <GlassEqualizer aria-label="Equalizer" bands={THREE} onValueChange={say('')} />
    </GlassDialogContent>
  </GlassDialog>
)
export const InPage = () => (
  <div style={{ height: 3000, paddingTop: 200 }}>
    <GlassEqualizer aria-label="Equalizer" bands={THREE} onValueChange={say('')} />
  </div>
)
export const OnCards = () => (
  <div className="grid grid-cols-2">
    {['#0a8f43', '#d0212b', '#ffffff', '#000000'].map((background) => (
      <div key={background} style={{ background }} className="p-6">
        <GlassCard className="p-5">
          <GlassEqualizer aria-label={background} defaultValue={[5, 3, -1, -3, 1, 4]} />
        </GlassCard>
      </div>
    ))}
  </div>
)
