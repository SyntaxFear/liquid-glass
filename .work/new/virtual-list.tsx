import { useRef, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const w = (typeof window === 'undefined' ? {} : window) as any
const of = (n: number, from = 0) => Array.from({ length: n }, (_, i) => ({ id: from + i, name: `Guest ${from + i}` }))
type Guest = ReturnType<typeof of>[number]
/** Rows of 40 to 140 px that nobody has told it of. */
const uneven = (i: number) => 40 + ((i * 37) % 101)

export const Basic = () => (
  <GlassVirtualList aria-label="Guests" items={of(5000)}>
    {({ name }, i) => <GlassItem title={name} meta={i + 1} onClick={() => (w.pressed = i)} />}
  </GlassVirtualList>
)
/** Items, sizes and the way to them are the test's. */
export const Many = () => {
  const [items, set] = useState<Guest[]>(() => of(1000))
  const [list] = useState(createVirtualListController)
  const [grown, grow] = useState<Record<number, number>>({})
  w.items = set
  w.list = list
  w.grow = grow
  w.drawn = 0
  return (
    <GlassVirtualList aria-label="Guests" items={items} itemKey={(g) => g.id} controller={list} className="h-96 w-80 max-w-full">
      {({ id, name }) => {
        w.drawn++
        return (
          <div data-id={id} style={{ height: grown[id] ?? uneven(id) }}>
            <button type="button">{name}</button>
          </div>
        )
      }}
    </GlassVirtualList>
  )
}
export const Empty = () => {
  const [items, set] = useState<Guest[]>([])
  w.items = set
  return (
    <>
      <GlassVirtualList aria-label="Guests" items={items}>
        {({ name }) => <GlassItem title={name} />}
      </GlassVirtualList>
      <GlassVirtualList aria-label="Own" items={[]} empty={<p id="own">Nobody has answered</p>}>
        {() => null}
      </GlassVirtualList>
    </>
  )
}
export const Long = () => (
  <GlassVirtualList aria-label="Guests" items={of(300)} className="h-80 w-60">
    {({ id }) => <GlassItem title={id % 2 ? 'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen' : 'مرحبا بكم في القائمة الطويلة جدا'} description={'A line that goes on. '.repeat(id % 7)} meta="12:30" />}
  </GlassVirtualList>
)
/** Two million rows, higher than any browser's box. */
export const Huge = () => {
  const [items] = useState(() => Array.from({ length: 2_000_000 }, (_, i) => i))
  const [list] = useState(createVirtualListController)
  w.list = list
  return (
    <GlassVirtualList aria-label="Guests" items={items} controller={list} className="h-96 w-80 max-w-full">
      {(_, i) => (
        <div data-id={i} style={{ height: 30 + (i % 3) * 15 }}>
          <button type="button">Row {i}</button>
        </div>
      )}
    </GlassVirtualList>
  )
}
/** More of them, as the test lets them come. */
export const More = () => {
  const [items, set] = useState<Guest[]>([])
  const [on, setOn] = useState(true)
  w.asked ??= 0
  w.on = setOn
  return (
    <GlassVirtualList
      aria-label="Guests"
      items={items}
      itemKey={(g) => g.id}
      className="h-96 w-80 max-w-full"
      loadingLabel="More guests"
      onReachEnd={
        on
          ? () => {
              w.asked++
              return new Promise<void>((done, fail) => {
                w.come = (n: number) => (set((all) => [...all, ...of(n, all.length)]), done())
                w.fail = () => fail(new Error('offline'))
              }).catch(() => (w.failed = true))
            }
          : undefined
      }
    >
      {({ name }) => <GlassItem title={name} />}
    </GlassVirtualList>
  )
}
/** Without a promise. */
export const Plain = () => {
  const [items, set] = useState(() => of(3))
  return (
    <GlassVirtualList aria-label="Guests" items={items} onReachEnd={items.length < 60 ? () => set((all) => [...all, ...of(3, all.length)]) : undefined} className="h-96 w-80 max-w-full">
      {({ name }) => <GlassItem title={name} />}
    </GlassVirtualList>
  )
}
/** What the rows do themselves. */
export const Swipe = () => {
  const [items, set] = useState(() => of(500))
  return (
    <GlassVirtualList aria-label="Guests" items={items} itemKey={(g) => g.id} className="h-96 w-80 max-w-full">
      {({ id, name }) => <GlassItem title={name} onClick={() => {}} swipeActions={[{ label: 'Delete', icon: <svg />, tone: 'red', onSelect: () => set((all) => all.filter((g) => g.id !== id)) }]} />}
    </GlassVirtualList>
  )
}
export const Own = () => {
  const ref = useRef<HTMLUListElement>(null)
  w.ref = ref
  return <GlassVirtualList ref={ref} id="mine" data-mine="1" title="Mine" onFocus={() => (w.focused = true)} onScroll={() => (w.scrolled = true)} aria-label="Guests" className="h-60 w-72 rounded-2xl" contentClassName="p-3" items={of(100)}>{({ name }) => <GlassItem title={name} onClick={() => {}} />}</GlassVirtualList>
}
export const OnCard = () => (
  <GlassCard className="flex h-80 w-80 flex-col p-2">
    <p>Guests</p>
    <GlassVirtualList variant="bare" aria-label="Guests" className="max-h-none min-h-0 flex-1" items={of(100)}>
      {({ name }) => <GlassItem title={name} />}
    </GlassVirtualList>
  </GlassCard>
)
/** In a dialog that is still opening, straight to a row far down. */
export const InDialog = () => {
  const [list] = useState(createVirtualListController)
  w.list = list
  return (
    <GlassDialog>
      <GlassDialogTrigger>Open</GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Guests</GlassDialogTitle>
        <GlassVirtualList variant="bare" aria-label="Guests" className="h-60" controller={list} items={of(5000)}>
          {({ id, name }) => (
            <div data-id={id} style={{ height: uneven(id) }}>
              {name}
            </div>
          )}
        </GlassVirtualList>
      </GlassDialogContent>
    </GlassDialog>
  )
}
/** A tab that is not open yet. */
export const Hidden = () => {
  const [open, set] = useState(false)
  w.open = set
  return (
    <div hidden={!open}>
      <GlassVirtualList aria-label="Guests" items={of(1000)} onReachEnd={() => void (w.asked = (w.asked ?? 0) + 1)} className="h-96 w-80 max-w-full">
        {({ name }) => <GlassItem title={name} />}
      </GlassVirtualList>
    </div>
  )
}
