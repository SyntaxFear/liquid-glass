import { startTransition, useEffect, useRef, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSeatPicker, type GlassSeatRow } from '@/components/liquid-glass/glass-seat-picker'

type W = Window & { said?: string[]; use?: (o: object) => void; ref?: HTMLElement | null; sent?: string[]; heard?: string[]; put?: (v: string[] | undefined) => void; drawn?: number }
const w = () => window as W
const say = (value: string[]) => void (w().said ??= []).push(value.join())
/** A  1 2 _ 3 4 | B  1 2 _ 3 4 | C  _ 1 _ 2 _ */
const ROWS: GlassSeatRow[] = [
  { label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] },
  { label: 'B', seats: ['B1', 'B2', null, 'B3', 'B4'] },
  { label: 'C', seats: [null, 'C1', null, 'C2', null], gap: true },
]
const TIERS = [{ id: 'near', label: 'Near', price: '$40', tone: 'orange' as const }, { id: 'far', label: 'Far' }]
const hall = (lines: number, long: number) => Array.from({ length: lines }, (_, r) => ({ label: `${r + 1}`, seats: Array.from({ length: long }, (_, i) => `${r + 1}-${i + 1}`) }))

export const Basic = () => <GlassSeatPicker aria-label="Seats" rows={ROWS} taken={['A2']} defaultValue={['B3']} />
export const Many = () => (
  <div className="flex flex-col gap-6">
    {(['sm', 'lg'] as const).map((size) => (
      <GlassSeatPicker key={size} size={size} aria-label={size} rows={ROWS} taken={['A2']} defaultValue={['B3']} tiers={TIERS} stage={false} />
    ))}
    <GlassSeatPicker aria-label="Off" disabled rows={ROWS} defaultValue={['B3']} />
    <GlassSeatPicker aria-label="Ticket" readOnly rows={ROWS} taken={['B3']} defaultValue={['B3']} legend={false} />
  </div>
)
export const Empty = () => <GlassSeatPicker aria-label="None" rows={[]} />
export const Long = () => (
  <GlassSeatPicker
    aria-label="Hall"
    rows={[{ label: 'Loge 12', seats: [{ id: 'x', label: 'Tisch' }, { id: 'y', icon: <svg aria-hidden viewBox="0 0 8 8" className="size-4 fill-current"><circle cx="4" cy="4" r="3" /></svg>, detail: 'Wheelchair space', tier: 'long' }] }, ...hall(14, 34)]}
    taken={hall(14, 34).flatMap((row, r) => row.seats.filter((_, i) => (i * 7 + r * 5) % 4 === 0))}
    tiers={[{ id: 'long', label: 'Rollstuhlplätze mit Begleitperson in der ersten Reihe', price: '1.234,50 €', tone: 'green' }]}
    stage="Bühne der Donaudampfschifffahrtsgesellschaft"
  />
)

/** Everything can be changed from the outside, and what it says is written down. */
export function Driven() {
  const [more, use] = useState<object>({})
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    Object.assign(w(), { use, said: [], sent: [], heard: [] })
    w().ref = ref.current
  }, [])
  return (
    <form onSubmit={(event) => (event.preventDefault(), void w().sent!.push(new URLSearchParams(new FormData(event.currentTarget) as never).toString()))} onInput={() => w().heard?.push('input')}>
      <input aria-label="before" className="w-20" />
      <GlassSeatPicker ref={ref} id="mine" data-mine="" style={{ marginTop: 7 }} className="self-start" aria-label="Seats" name="seat" rows={ROWS} taken={['A2', 'C2']} defaultValue={['B3']} onValueChange={say} {...more} />
      <input aria-label="after" className="w-20" />
      <button type="reset">Reset</button>
      <button>Send</button>
    </form>
  )
}
/** Parents that refuse or answer late. */
function Parents({ how }: { how: string }) {
  const [value, setValue] = useState<string[] | undefined>([])
  useEffect(() => void Object.assign(w(), { said: [], put: setValue }), [])
  return (
    <GlassSeatPicker
      aria-label="Seats"
      rows={ROWS}
      value={value}
      max={3}
      onValueChange={(next) => {
        say(next)
        if (how === 'late') setTimeout(() => setValue(next), 150)
        if (how === 'slow') startTransition(() => setValue(next))
      }}
    />
  )
}
export const Late = () => <Parents how="late" />
export const Slow = () => <Parents how="slow" />
export const Refuses = () => <Parents how="no" />
export const Fields = () => (
  <form>
    <GlassField name="seat">
      <GlassFieldLabel>Your seats</GlassFieldLabel>
      <GlassSeatPicker rows={ROWS} defaultValue={['A1', 'A3']} onValueChange={say} />
      <GlassFieldHint>Two at most</GlassFieldHint>
    </GlassField>
    <GlassField disabled>
      <GlassFieldLabel>Off by its field</GlassFieldLabel>
      <GlassSeatPicker rows={ROWS} onValueChange={say} />
    </GlassField>
    <fieldset disabled>
      <GlassSeatPicker aria-label="In a set" rows={ROWS} onValueChange={say} />
    </fieldset>
  </form>
)
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>Seats</GlassDialogTitle>
      <GlassSeatPicker aria-label="Seats" rows={ROWS} onValueChange={say} />
    </GlassDialogContent>
  </GlassDialog>
)
export const OnCards = () => (
  <div className="grid grid-cols-2">
    {['#0a8f43', '#d0212b', '#ffffff', '#000000'].map((background) => (
      <div key={background} style={{ background }} className="p-6">
        <GlassCard className="p-5">
          <GlassSeatPicker aria-label={background} rows={[...ROWS.slice(0, 2), { label: 'C', seats: ['near', 'box', null, 'side', 'far'].map((tier) => tier && { id: `C${tier}`, label: '9', tier }) }]} taken={['A2', 'B4']} defaultValue={['B3']} tiers={[...TIERS, { id: 'box', label: 'Box', price: '$90', tone: 'red' }, { id: 'side', label: 'Side', tone: 'green' }]} />
        </GlassCard>
      </div>
    ))}
  </div>
)
/** 1,200 seats, whose parent draws again on every press. */
export function Hall() {
  const [rows] = useState(() => hall(30, 40))
  const [, again] = useState(0)
  return <GlassSeatPicker aria-label="Hall" size="sm" rows={rows} onValueChange={(next) => (say(next), again((n) => n + 1))} />
}
