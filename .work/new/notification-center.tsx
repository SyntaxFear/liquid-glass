import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon } from '@hugeicons/core-free-icons'
import { useState, type ComponentProps } from 'react'

import { GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, createToaster } from '@/components/liquid-glass/glass-toast'

const mail = <HugeiconsIcon icon={Mail01Icon} />
const days = <HugeiconsIcon icon={Calendar03Icon} />
type Items = readonly GlassNotification[]
const w = globalThis as unknown as { said: string[]; put: (items: Items | ((now: Items) => Items)) => void; toast: ReturnType<typeof createToaster>; items: Items; show: (on: boolean) => void }
const say = (what: string) => (w.said = [...(w.said ?? []), what])
const told = (items: Items) => say(items.map((item) => item.id + (item.read ? '' : '*')).join(''))
const ago = (minutes: number) => Date.now() - minutes * 60_000
const one = (id: string, group?: string, more: Partial<GlassNotification> = {}): GlassNotification => ({ id, title: `News ${id}`, description: 'Something has happened', group, ...more })
const SIX: Items = [
  one('a', 'Mail', { media: mail, time: ago(2) }),
  one('b', 'Mail', { media: mail, time: ago(65) }),
  one('c', 'Days', { media: days, time: ago(5), type: 'info' }),
  one('d', 'Mail', { media: mail, time: ago(400), read: true }),
  one('e', 'Mail', { media: mail, read: true }),
  one('f', 'Code', { type: 'error', time: ago(9), read: true }),
]

export function Basic() {
  return <GlassNotificationCenter defaultItems={SIX} maxVisible={2} onItemsChange={told} />
}
export function Many() {
  return <GlassNotificationCenter defaultItems={Array.from({ length: 200 }, (_, i) => one(`${i}`, i % 4 ? `Group ${i % 9}` : undefined, { time: ago(i * 37), type: i % 5 ? undefined : 'warning', read: i % 3 === 0 }))} />
}
export function Empty() {
  return <GlassNotificationCenter />
}
export function Long() {
  return (
    <GlassNotificationCenter
      title="Everything that has happened while you were away from here"
      defaultItems={[
        one('a', 'Donaudampfschifffahrtsgesellschaftskapitän and the rest of the family', { title: 'Donaudampfschifffahrtsgesellschaftskapitänsmütze', description: 'وصف طويل 📅 https://example.com/a-very-long-address-without-any-place-to-break-it-anywhere', time: ago(100000) }),
        one('b', 'Donaudampfschifffahrtsgesellschaftskapitän and the rest of the family', { description: undefined, actions: <GlassItemAction>Answer them now</GlassItemAction>, time: ago(2) }),
        ...['c', 'd', 'e'].map((id) => one(id, 'Donaudampfschifffahrtsgesellschaftskapitän and the rest of the family')),
      ]}
    />
  )
}
/** Kept by the page, with ways to change it from outside. */
export function Kept() {
  const [items, setItems] = useState<Items>(SIX)
  w.put = setItems
  w.items = items
  return <GlassNotificationCenter items={items} onItemsChange={(next) => (told(next), setItems(next))} maxVisible={2} />
}
export function Refusing() {
  return <GlassNotificationCenter items={SIX} onItemsChange={told} maxVisible={2} />
}
export function Late() {
  const [items, setItems] = useState<Items>(SIX)
  return <GlassNotificationCenter items={items} onItemsChange={(next) => (told(next), setTimeout(() => setItems(next), 700))} maxVisible={2} />
}
export function Pressed() {
  return (
    <GlassNotificationCenter
      onItemsChange={told}
      defaultItems={[
        one('a', undefined, { onSelect: () => say('chosen a') }),
        one('b', undefined, { href: '#b' }),
        one('c', undefined, { href: '#c', onSelect: (event) => (event.preventDefault(), say('kept c')) }),
        one('d', undefined, { actions: <GlassItemAction onClick={() => say('answer')}>Answer</GlassItemAction>, onSelect: () => say('chosen d') }),
        one('e'),
      ]}
    />
  )
}
export function Times() {
  const at = (d: number, h = 12) => {
    const day = new Date()
    day.setDate(day.getDate() + d)
    day.setHours(h, 0, 0, 0)
    return day
  }
  const all: [string, GlassNotification['time']][] = [['now', Date.now()], ['minutes', ago(5)], ['soon', ago(-10.5)], ['hours', ago(181)], ['yesterday', at(-1, 0)], ['week', at(-4)], ['date', at(-60)], ['year', '2019-05-12T10:00:00Z'], ['wrong', 'no date'], ['none', undefined], ['nought', 0]]
  return <GlassNotificationCenter defaultItems={all.map(([id, time]) => one(id, undefined, { title: id, time }))} />
}
export function Twice() {
  return <GlassNotificationCenter onItemsChange={told} defaultItems={[one('a', ''), one('a', 'Mail'), one('', 'Mail'), one('b', 'Mail', { title: '' })]} />
}
export function Own() {
  return (
    <GlassNotificationCenter
      variant="glass"
      id="own"
      data-mine="own"
      ref={(el) => void (el && say(el.id))}
      onFocus={() => say('focus')}
      onPointerEnter={() => say('enter')}
      title="Neues"
      locale="de"
      labels={{ clear: 'Leeren', clearGroup: (group) => `${group} leeren`, more: (n) => `${n} weitere`, less: 'Weniger', unread: (n) => `${n} ungelesen`, isUnread: 'Ungelesen', remove: 'Entfernen', markRead: 'Gelesen', markUnread: 'Ungelesen', options: 'Mehr' }}
      empty={<p>Nichts</p>}
      className="w-96 max-h-80 rounded-[10px]"
      defaultItems={SIX}
      maxVisible={1}
    />
  )
}
export function Wide() {
  return (
    <div style={{ width: '100%' }}>
      <GlassNotificationCenter className="w-full" defaultItems={SIX} />
      <GlassNotificationCenter className="w-fit" defaultItems={SIX.slice(0, 1)} title="Fit" />
      <GlassNotificationCenter className="max-w-60" defaultItems={SIX.slice(0, 1)} title="Most" />
      <GlassNotificationCenter variant="bare" defaultItems={SIX.slice(0, 1)} title="Bare" />
    </div>
  )
}
export function InForm() {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        say('sent')
      }}
    >
      <GlassNotificationCenter defaultItems={SIX} maxVisible={2} />
    </form>
  )
}

const Bell = (props: Partial<ComponentProps<typeof GlassNotificationBell>>) => <GlassNotificationBell onItemsChange={told} onOpenChange={(open) => void say(open ? 'open' : 'shut')} maxVisible={2} {...props} />
export function InBell() {
  return (
    <div style={{ display: 'flex', gap: 24, padding: 20 }}>
      <Bell defaultItems={[one('z', 'Mail', { onSelect: () => say('chosen') }), ...SIX]} align="start" />
      <Bell label="None" />
      <Bell label="Crowd" size="lg" defaultItems={Array.from({ length: 120 }, (_, i) => one(`${i}`))} />
      <Bell label="Small" size="sm" readOnClose={false} defaultItems={SIX} />
    </div>
  )
}
/** Yours to open, and one that comes open. */
export function BellKept() {
  const [open, setOpen] = useState(false)
  w.show = setOpen
  return (
    <div style={{ display: 'flex', gap: 40, padding: 20 }}>
      <Bell defaultItems={SIX} open={open} onOpenChange={(next) => (say(next ? 'open' : 'shut'), setOpen(next))} align="start" />
    </div>
  )
}

const queue = createToaster({ duration: 60_000 })
/** What the toaster has said, kept; `toast` on the window sends more. */
export function Toasts() {
  const [items, setItems] = useToastNotifications({ toaster: queue, limit: 5, from: ({ title, data }) => (title === 'Quiet' ? null : (data as Partial<GlassNotification> | undefined)) })
  w.toast = queue
  w.items = items
  return (
    <>
      <GlassNotificationCenter items={items} onItemsChange={setItems} />
      <GlassToaster toaster={queue} gather={false} side="bottom" />
    </>
  )
}
/** The list is there and has its first news in one update. */
export function AtOnce() {
  const [items, setItems] = useState<Items | null>(null)
  return (
    <>
      <button type="button" onClick={() => setItems([one('n', 'Mail'), ...SIX])}>
        Go
      </button>
      {items && <GlassNotificationCenter items={items} onItemsChange={setItems} maxVisible={2} />}
    </>
  )
}
/** Answers 80 ms late. */
export function Soon() {
  const [items, setItems] = useState<Items>([...SIX, one('g', 'Code')])
  w.items = items
  return (
    <>
      <GlassNotificationCenter items={items} onItemsChange={(next) => (told(next), setTimeout(() => setItems(next), 80))} maxVisible={2} />
      <GlassNotificationBell items={items} onItemsChange={(next) => (told(next), setTimeout(() => setItems(next), 80))} />
    </>
  )
}
/** Everything in it is made anew whenever the page renders, which it does all the time. */
export function Drawn() {
  const [n, setN] = useState(0)
  const [items, setItems] = useState<Items>(SIX)
  ;(w as unknown as { again: () => void }).again = () => setN((now) => now + 1)
  const made = items.map((item) => ({ ...item, title: <b>{`News ${item.id}`}</b>, media: <HugeiconsIcon icon={Mail01Icon} />, actions: item.id === 'c' ? <GlassItemAction>Answer</GlassItemAction> : undefined }))
  return (
    <div data-n={n} style={{ display: 'grid', gap: 20, padding: 20 }}>
      <GlassNotificationBell items={made} onItemsChange={setItems} icon={<HugeiconsIcon icon={Mail01Icon} />} />
      <GlassNotificationCenter items={made} onItemsChange={(next) => (told(next), setItems(next))} maxVisible={2} title={<i>All</i>} empty={<p>Nothing</p>} />
    </div>
  )
}
export const InBar = () => (
  <GlassNavbar>
    <GlassNavbarActions>
      {(['sm', 'md', 'lg'] as const).map((size) => <Bell key={size} variant="plain" size={size} label={size} defaultItems={SIX} />)}
      <GlassNavbarAction>Sign in</GlassNavbarAction>
    </GlassNavbarActions>
  </GlassNavbar>
)
