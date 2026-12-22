import { useEffect, useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'

type W = Window & { use?: (o: object) => void; put?: (n: string[]) => void; told?: unknown[]; pressed?: string[]; submitted?: number }
const w = () => window as W
const Tip = ({ name }: { name: string }) => (
  <article className="flex h-28 flex-col gap-2">
    <h3 className="text-[17px] leading-6 font-semibold">{name}</h3>
    <p className="text-sm leading-6">What there is to say about it.</p>
    <button className="self-start underline" onClick={() => w().pressed?.push(name)}>
      Open {name}
    </button>
  </article>
)
const names = (n: number) => Array.from({ length: n }, (_, i) => `Card ${i + 1}`)

export const Basic = () => (
  <GlassCardStack aria-label="Tips">
    {names(5).map((name) => (
      <Tip key={name} name={name} />
    ))}
  </GlassCardStack>
)
export const Many = () => (
  <GlassCardStack aria-label="Many" loop>
    {names(1000).map((name) => (
      <Tip key={name} name={name} />
    ))}
  </GlassCardStack>
)
export const Empty = () => <GlassCardStack aria-label="None" />
export const Long = () => (
  <GlassCardStack aria-label="Long">
    <p className="wrap-anywhere">Donaudampfschifffahrtsgesellschaftskapitänskajütentürschlüsselloch und noch ein ganzer Satz danach</p>
    <p>{'A very long card. '.repeat(40)}</p>
    <p>مدينة تبليسي القديمة</p>
  </GlassCardStack>
)
/** Everything can be changed from the outside; what it tells is kept in `told`. */
export function Driven() {
  const [more, use] = useState<object>({})
  const [list, put] = useState(names(5))
  useEffect(() => void Object.assign(w(), { use, put, told: [], pressed: [] }), [])
  return (
    <GlassCardStack id="mine" data-mine="" style={{ marginTop: 7 }} className="mx-auto max-w-72" aria-label="Tips" onValueChange={(i) => w().told?.push(i)} {...more}>
      {list.map((name) => (
        <Tip key={name} name={name} />
      ))}
    </GlassCardStack>
  )
}
export function Kept() {
  const [at, set] = useState(1)
  return (
    <div className="flex max-w-72 flex-col gap-6">
      <GlassCardStack aria-label="Refuses" value={1}>
        {names(4).map((name) => (
          <Tip key={name} name={name} />
        ))}
      </GlassCardStack>
      <GlassCardStack aria-label="Late" value={at} onValueChange={(next) => setTimeout(() => set(next), 80)}>
        {names(4).map((name) => (
          <Tip key={name} name={name} />
        ))}
      </GlassCardStack>
    </div>
  )
}
/** Answers after 80 ms, or (`deaf`) never. */
export function Slow() {
  const [at, set] = useState(0)
  useEffect(() => void (w().told = []), [])
  return (
    <GlassCardStack
      className="max-w-72"
      aria-label="Slow"
      value={at}
      onValueChange={(next) => {
        w().told?.push(next)
        if (!w().deaf) setTimeout(() => set(next), 80)
      }}
    >
      {names(8).map((name) => (
        <Tip key={name} name={name} />
      ))}
    </GlassCardStack>
  )
}
export function Answered() {
  const [list, set] = useState(['A', 'B', 'C'])
  useEffect(() => void Object.assign(w(), { again: () => set(['A', 'B', 'C']) }), [])
  return (
    <GlassCardStack className="max-w-72" aria-label="Requests" empty="All answered">
      {list.map((name) => (
        <article key={name} className="flex h-28 flex-col gap-2">
          <h3>{name}</h3>
          <button type="button" onClick={() => set(list.filter((one) => one !== name))}>
            Accept
          </button>
        </article>
      ))}
    </GlassCardStack>
  )
}
/** What opens out of a card lies in it in the page. */
export function Opens() {
  return (
    <GlassCardStack className="max-w-72" aria-label="Opens" ref={(el) => void (w().mine = el)}>
      {names(4).map((name) => (
        <article key={name} className="flex h-28 flex-col gap-2">
          <h3>{name}</h3>
          <div role="listbox" tabIndex={0} aria-label="Wheel" className="h-4 w-20 shrink-0" />
          <GlassDialog>
            <GlassDialogTrigger>Ask</GlassDialogTrigger>
            <GlassDialogContent className="w-80">
              <GlassDialogTitle>Sure?</GlassDialogTitle>
              <p data-text="">Some words that are longer than one line of this dialog here.</p>
            </GlassDialogContent>
          </GlassDialog>
          <GlassPopover>
            <GlassPopoverTrigger>More</GlassPopoverTrigger>
            <GlassPopoverContent className="w-64 p-5">
              <p data-text="">Some words in a popover.</p>
            </GlassPopoverContent>
          </GlassPopover>
        </article>
      ))}
    </GlassCardStack>
  )
}
/** Moved in the page without a new size, beside something on its right; and in the second slide of a Carousel. */
export function Moved() {
  const [side, set] = useState(0)
  useEffect(() => void Object.assign(w(), { side: set }), [])
  return (
    <div className="flex w-full items-start gap-4">
      <div style={{ width: side }} className="shrink-0" />
      <GlassCardStack aria-label="Moved" className="w-60 shrink-0">
        {names(4).map((name) => (
          <Tip key={name} name={name} />
        ))}
      </GlassCardStack>
      <div data-beside="" className="relative h-40 w-24 shrink-0 bg-red-500" />
    </div>
  )
}
export const Slides = () => (
  <div data-view="" className="flex w-96 snap-x snap-mandatory overflow-x-auto">
    {['One', 'Two'].map((one) => (
      <div key={one} className="flex w-96 shrink-0 snap-start justify-center py-4">
        <GlassCardStack aria-label={one} className="w-60">
          {names(3).map((name) => (
            <Tip key={name} name={name} />
          ))}
        </GlassCardStack>
      </div>
    ))}
  </div>
)
export const InForm = () => (
  <form
    onSubmit={(event) => {
      event.preventDefault()
      w().submitted = (w().submitted ?? 0) + 1
    }}
  >
    <GlassCardStack aria-label="Questions" className="max-w-72">
      <label key="a">
        First <input name="first" defaultValue="one two" className="w-full border" />
      </label>
      <label key="b">
        Second <input name="second" className="w-full border" />
      </label>
    </GlassCardStack>
  </form>
)
export const Bare = () => (
  <GlassCardStack variant="bare" controls={false} aria-label="Colours" className="h-60 max-w-60">
    {['bg-[#e0383e]', 'bg-[#1f6b3f]', 'bg-[#0f3d86]'].map((colour) => (
      <div key={colour} className={`size-full rounded-[28px] ${colour}`} />
    ))}
  </GlassCardStack>
)
