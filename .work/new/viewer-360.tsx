import { startTransition, useEffect, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

type W = Window & { said?: string[]; use?: (o: object) => void; ref?: HTMLElement | null; put?: (v: number | undefined) => void; theirs?: string[] }
const w = () => window as W
const say = (who: string) => (value: number) => void (w().said ??= []).push(`${who}${value}`)
/** Photo `i` is a flat colour whose red says which it is: ten more for each. */
const flat = (i: number, wide = 80, tall = 80, more = '') =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${tall}"><rect width="${wide}" height="${tall}" fill="rgb(${i * 10},100,200)"/>${more}</svg>`)}`
const TWELVE = Array.from({ length: 12 }, (_, i) => flat(i))

export const Basic = () => <GlassViewer360 alt="A blue thing" images={TWELVE} className="max-w-60" />
export const Many = () => (
  <div className="flex flex-col gap-4">
    <GlassViewer360 alt="Wide" images={Array.from({ length: 72 }, (_, i) => flat(i / 4, 160, 90))} ratio={16 / 9} className="w-56" defaultValue={200} />
    <GlassViewer360 alt="No ring" images={TWELVE} ring={false} className="w-40" />
    <GlassViewer360 alt="Off" images={TWELVE} disabled className="w-40" />
    <GlassViewer360 alt="High" images={TWELVE} className="h-72 w-full" />
  </div>
)
export const Empty = () => (
  <div className="flex flex-col gap-4">
    <GlassViewer360 alt="None" images={[]} className="w-40" />
    <GlassViewer360 alt="One" images={TWELVE.slice(0, 1)} className="w-40" />
  </div>
)
/** One photo does not come, and one set does not come at all. */
export const Broken = () => (
  <div className="flex flex-col gap-4">
    <GlassViewer360 alt="A hole" images={TWELVE.map((image, i) => (i === 3 ? 'data:image/png;base64,AAAA' : image))} className="w-40" />
    <GlassViewer360 alt="A lost thing" images={['data:image/png;base64,AAAA', 'data:image/png;base64,AAAB']} className="w-60" />
  </div>
)

/** Everything can be changed from the outside, and what it says is written down. */
export function Driven() {
  const [{ key, ...more }, use] = useState<{ key?: string }>({})
  useEffect(() => {
    Object.assign(w(), { use, said: [], theirs: [] })
  }, [])
  return (
    <div>
      <input aria-label="before" className="w-20" />
      <GlassViewer360 key={key} ref={(el) => void (w().ref = el)} id="mine" data-mine="" style={{ marginTop: 7 }} className="w-60 self-start" alt="A blue thing" images={TWELVE} onValueChange={say('')} onValueCommit={say('!')} onKeyDown={() => w().theirs!.push('key')} {...more} />
      <input aria-label="after" className="w-20" />
    </div>
  )
}
/** Parents that refuse, answer late, round, and clear. */
function Parents({ how, auto = false }: { how: string; auto?: boolean }) {
  const [value, setValue] = useState<number | undefined>(0)
  useEffect(() => void Object.assign(w(), { said: [], put: setValue }), [])
  return (
    <GlassViewer360
      alt="A blue thing"
      className="w-60"
      images={TWELVE}
      value={value}
      autoPlay={auto}
      duration={2}
      onValueCommit={say('!')}
      onValueChange={(next) => {
        say('')(next)
        if (how === 'now') setValue(next)
        if (how === 'late') setTimeout(() => setValue(next), 150)
        if (how === 'slow') startTransition(() => setValue(next))
        if (how === 'sides') setValue(Math.round(next / 90) * 90)
      }}
    />
  )
}
/** A tab for the colour: another set, with another number of photos, while it turns or is held. */
export function Sets({ keep = true }: { keep?: boolean }) {
  const [many, setMany] = useState(false)
  const [value, setValue] = useState(0)
  useEffect(() => void Object.assign(w(), { said: [], use: () => setMany((is) => !is) }), [])
  return (
    <GlassViewer360
      alt="A blue thing"
      className="w-60"
      images={many ? Array.from({ length: 18 }, (_, i) => flat(i)) : TWELVE}
      autoPlay={keep}
      duration={4}
      value={value}
      onValueCommit={say('!')}
      onValueChange={(next) => {
        say('')(next)
        setValue(next)
      }}
    />
  )
}
export const SetsHeld = () => <Sets keep={false} />
export const Late = () => <Parents how="late" />
export const LateAuto = () => <Parents how="late" auto />
export const Slow = () => <Parents how="slow" />
export const Refuses = () => <Parents how="no" />
export const RefusesAuto = () => <Parents how="no" auto />
export const Sides = () => <Parents how="sides" />
export const Auto = () => <Parents how="now" auto />
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>The thing</GlassDialogTitle>
      <GlassViewer360 alt="A blue thing" images={TWELVE} className="w-60" onValueChange={say('')} />
    </GlassDialogContent>
  </GlassDialog>
)
export const InPage = () => (
  <div style={{ height: 3000, paddingTop: 100 }}>
    <GlassViewer360 alt="A blue thing" images={TWELVE} className="w-60" onValueChange={say('')} onValueCommit={say('!')} />
  </div>
)
/** Far down the page: its photos are not fetched yet. */
export const Below = () => (
  <div style={{ paddingTop: 2500 }}>
    <GlassViewer360 alt="A blue thing" images={TWELVE} className="w-60" autoPlay onValueChange={say('')} />
  </div>
)
export const InSet = () => (
  <fieldset disabled>
    <GlassViewer360 alt="A blue thing" images={TWELVE} className="w-60" onValueChange={say('')} />
  </fieldset>
)
export const OnCards = () => (
  <div className="grid grid-cols-2">
    {['#0a8f43', '#d0212b', '#ffffff', '#000000'].map((background) => (
      <div key={background} style={{ background }} className="p-6">
        <GlassCard className="p-5">
          <GlassViewer360 alt={background} images={TWELVE} ratio={3} className="w-60" defaultValue={60} />
        </GlassCard>
      </div>
    ))}
  </div>
)
