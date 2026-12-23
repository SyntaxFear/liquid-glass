import { useEffect, useState } from 'react'

import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'

type W = Window & { use?: (o: object) => void; told?: boolean[]; pressed?: string[]; sent?: Record<string, unknown> }
const w = () => window as W
const say = (name: string) => () => void (w().pressed ??= []).push(name)

export const Basic = () => <GlassFlipCard aria-label="Porto" className="p-5" front={<h3 className="pe-8">Porto</h3>} back={<p className="pe-8">Three nights, two trains, one long lunch.</p>} />
export const Many = () => (
  <div className="flex flex-wrap gap-3">
    {Array.from({ length: 12 }, (_, i) => (
      <GlassFlipCard key={i} aria-label={`Card ${i}`} className="size-32 p-4" front={i} back={`Back ${i}`} />
    ))}
  </div>
)
export const Empty = () => <GlassFlipCard aria-label="Nothing" className="min-h-20 p-5" front={null} back={undefined} />
export const Long = () => (
  <GlassFlipCard
    aria-label="Long"
    className="p-5"
    front={<p className="pe-8 wrap-anywhere">Donaudampfschifffahrtsgesellschaftskapitänskajütentürschlüsselloch مدينة تبليسي</p>}
    back={<p className="pe-8">{'A great deal to say about it. '.repeat(30)}</p>}
  />
)
/** What it tells is kept in `told`; everything can be changed with `use`. */
export function Driven() {
  const [more, use] = useState<object>({})
  useEffect(() => void Object.assign(w(), { use, told: [], pressed: [] }), [])
  return (
    <div className="mx-auto w-72 pt-10">
      <GlassFlipCard
        ref={(el) => void ((w() as unknown as { el: unknown }).el = el)}
        id="mine"
        data-mine=""
        style={{ marginTop: 7 }}
        aria-label="Trip"
        className="h-56 p-5"
        onFlippedChange={(flipped) => w().told?.push(flipped)}
        onClick={() => w().pressed?.push('card')}
        front={
          <>
            <h3>Front words</h3>
            <button onClick={say('front')}>Front button</button>
            <input aria-label="Range" type="range" />
          </>
        }
        back={
          <>
            <h3>Back words</h3>
            <a href="#there" onClick={say('back')}>
              Back link
            </a>
            <input aria-label="Name" />
          </>
        }
        {...more}
      />
    </div>
  )
}
export const Refusing = () => <GlassFlipCard aria-label="Refuses" className="h-40 w-60 p-5" flipped={false} onFlippedChange={() => {}} front="Front" back="Back" />
export function Late() {
  const [flipped, set] = useState(false)
  return <GlassFlipCard aria-label="Late" className="h-40 w-60 p-5" flipped={flipped} onFlippedChange={(next) => setTimeout(() => set(next), 80)} front="Front" back="Back" />
}
export const InForm = () => (
  <form
    onSubmit={(event) => {
      event.preventDefault()
      w().sent = Object.fromEntries(new FormData(event.currentTarget))
    }}
  >
    <GlassFlipCard aria-label="Card" className="h-40 w-72 p-5" front={<input name="number" aria-label="Number" defaultValue="4821" required />} back={<input name="code" aria-label="Code" required />} />
    <button>Send</button>
    <fieldset disabled>
      <GlassFlipCard aria-label="Off" className="h-40 w-72 p-5" front="Front" back="Back" />
    </fieldset>
  </form>
)
export const Bare = () => (
  <GlassFlipCard variant="bare" controls={false} defaultFlipped aria-label="Picture" className="h-40 w-72" front={<div className="size-full rounded-[28px] bg-[#e0383e]" />} back={<div className="size-full rounded-[28px] bg-[#0f3d86]" />} />
)
