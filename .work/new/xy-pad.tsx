import { startTransition, useEffect, useRef, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassXYPad, type GlassXYPadValue } from '@/components/liquid-glass/glass-xy-pad'

type W = Window & { said?: string[]; use?: (o: object) => void; ref?: HTMLElement | null; sent?: string[]; theirs?: string[]; heard?: string[]; put?: (v: GlassXYPadValue | undefined) => void }
const w = () => window as W
const say = (who: string) => (value: GlassXYPadValue) => void (w().said ??= []).push(`${who}${value.x},${value.y}`)

export const Basic = () => <GlassXYPad aria-label="Filter" x={{ label: 'Cutoff' }} y={{ label: 'Resonance' }} />
export const Many = () => (
  <div className="flex flex-col gap-4">
    <GlassXYPad aria-label="Zero" x={{ min: -10, max: 10 }} y={{ min: -1, max: 1, step: 0.01 }} defaultValue={{ x: -4, y: 0.25 }} />
    <GlassXYPad aria-label="Off" disabled className="w-40" showValue={false} />
    <GlassXYPad aria-label="Read" readOnly className="h-40 w-full" color="#e0457b" />
  </div>
)
export const Long = () => (
  <GlassXYPad
    aria-label="Long"
    className="w-56"
    x={{ label: 'Donaudampfschifffahrtsgesellschaftskapitän', max: 1e9, step: 1000 }}
    y={{ label: 'The narrow passage between the two islands', format: { style: 'currency', currency: 'USD' }, max: 1e9 }}
  />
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
      <GlassXYPad
        ref={ref}
        id="mine"
        data-mine=""
        style={{ marginTop: 7 }}
        className="self-start"
        aria-label="Filter"
        defaultValue={{ x: 40, y: 60 }}
        x={{ name: 'cutoff', label: 'Cutoff' }}
        y={{ name: 'res', label: 'Res' }}
        onValueChange={say('')}
        onValueCommit={say('!')}
        onPointerDown={() => w().theirs!.push('down')}
        onKeyDown={() => w().theirs!.push('key')}
        {...more}
      />
      <input aria-label="after" className="w-20" />
      <button type="reset">Reset</button>
      <button>Send</button>
    </form>
  )
}
/** Parents that refuse, answer late, round, and clear. */
function Parents({ kind: how }: { kind: string }) {
  const [value, setValue] = useState<GlassXYPadValue | undefined>({ x: 50, y: 50 })
  useEffect(() => void Object.assign(w(), { said: [], put: setValue }), [])
  return (
    <GlassXYPad
      aria-label="Filter"
      value={value}
      onValueCommit={say('!')}
      onValueChange={(next) => {
        say('')(next)
        if (how === 'late') setTimeout(() => setValue(next), 150)
        if (how === 'slow') startTransition(() => setValue(next))
        if (how === 'tens') setValue({ x: Math.round(next.x / 10) * 10, y: Math.round(next.y / 10) * 10 })
      }}
    />
  )
}
export const Late = () => <Parents kind="late" />
export const Refuses = () => <Parents kind="no" />
export const Tens = () => <Parents kind="tens" />
export const Slow = () => <Parents kind="slow" />
export const Fields = () => (
  <div className="flex flex-col gap-4">
    <GlassField name="spot">
      <GlassFieldLabel>Spot</GlassFieldLabel>
      <GlassXYPad onValueChange={say('F')} />
      <GlassFieldHint>Slowly</GlassFieldHint>
    </GlassField>
    <GlassField disabled>
      <GlassFieldLabel>Off by its field</GlassFieldLabel>
      <GlassXYPad onValueChange={say('O')} />
    </GlassField>
    <fieldset id="set">
      <GlassXYPad aria-label="In a set" onValueChange={say('S')} />
    </fieldset>
  </div>
)
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>Light</GlassDialogTitle>
      <GlassXYPad aria-label="Light" onValueChange={say('')} onValueCommit={say('!')} />
    </GlassDialogContent>
  </GlassDialog>
)
export const OnCards = () => (
  <div>
    {['#0a8f43', '#ffffff', '#000000'].map((background) => (
      <div key={background} style={{ background }} className="p-6">
        <GlassCard className="p-6">
          <GlassXYPad aria-label={background} showValue={false} defaultValue={{ x: 40, y: 40 }} />
        </GlassCard>
      </div>
    ))}
  </div>
)
export const InPage = () => (
  <div>
    <GlassXYPad aria-label="Light" onValueChange={say('')} onValueCommit={say('!')} />
    <div className="h-[2000px]" />
  </div>
)
