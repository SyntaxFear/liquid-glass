import { useEffect, useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const kept = <T,>(k: string, d: T): [T, (f: T | ((v: T) => T)) => void] => { const [v, s] = useState<T>(() => JSON.parse(localStorage.getItem(k) ?? 'null') ?? d); useEffect(() => localStorage.setItem(k, JSON.stringify(v))); return [v, s] }
const State = ({ v }: any) => <pre id="state" className="text-xs whitespace-pre-wrap wrap-anywhere">{JSON.stringify(v)}</pre>
const ink = 'flex flex-col gap-5 text-neutral-900 dark:text-white'
/** A shop: things are put in, one more, one out and back in, paid, empty. */
export const Shop = () => {
  const [items, setItems] = kept<any[]>('cart', [])
  const [paid, setPaid] = useState(false)
  const goods = [{ id: 'mug', title: 'Enamel mug', price: 24, max: 3 }, { id: 'lamp', title: 'Reading lamp with a very long name in two lines', price: 1289.5, originalPrice: 1500, href: '#lamp', media: <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Cpath fill='teal' d='M0 0h9v9H0z'/%3E%3C/svg%3E" alt="" /> }, { id: 'book', title: 'Notizbuch', price: 6.8, description: 'Lined' }]
  const add = (g: any) => { setPaid(false); setItems((all) => all.some((i) => i.id === g.id) ? all.map((i) => i.id === g.id ? { ...i, quantity: i.quantity + 1 } : i) : [...all, { ...g, media: undefined, quantity: 1 }]) }
  const cart = (extra: any) => <GlassShoppingCart items={items} onQuantityChange={(id, quantity) => setItems((all) => all.map((i) => i.id === id ? { ...i, quantity } : i))} onRemove={async (id) => { await wait(200); setItems((all) => all.filter((i) => i.id !== id)) }} adjustments={[{ label: 'Delivery', amount: items.length ? 4.5 : null }]} onCheckout={async () => { await wait(800); setItems([]); setPaid(true) }} {...extra} />
  return <div className={ink}><header className="flex items-center gap-3"><b>Shop</b><span className="flex-1" /><GlassPopover><GlassPopoverTrigger>{`Cart (${items.reduce((n, i) => n + i.quantity, 0)})`}</GlassPopoverTrigger><GlassPopoverContent className="w-80">{cart({ variant: 'bare' })}</GlassPopoverContent></GlassPopover></header>
    <div className="flex flex-wrap gap-2">{goods.map((g) => <GlassButton key={g.id} onClick={() => add(g)}>{`Add ${g.id}`}</GlassButton>)}</div>
    <div id="side">{cart({ className: 'max-w-sm' })}</div>{paid && <p>Thank you</p>}<State v={items.map((i) => [i.id, i.quantity])} /><footer>foot</footer></div>
}
/** What happened in a team: read, filtered, more loaded, marked read. */
export const Feed = () => {
  const [items, setItems] = useState<any[]>([
    { id: '9', people: [{ name: 'Yuki Ono', href: '#y' }], action: <>moved <a href="#b">Boat list</a> to Done</>, time: '2026-12-29T08:02:00Z', unread: true, body: 'Finally.' },
    ...['Ana', 'Ben', 'Cleo', 'Dan', 'Eva'].map((n, i) => ({ id: `l${i}`, people: [{ name: `${n} Beridze` }], action: 'liked Harbour plan', group: 'like', time: `2026-12-29T0${7 - i}:00:00Z`, unread: i < 2 })),
    { id: '2', people: [{ name: 'Konstantin von Hohenberg-Schwarzenau' }], action: 'deleted Rechnungsübersicht-2026-Dezember-final.pdf', time: Date.parse('2026-12-20T07:00:00Z') }])
  const [more, setMore] = useState(true)
  return <div className={ink}><h1 className="text-xl font-semibold">Activity</h1><GlassButton onClick={() => setItems((a) => a.map((i) => ({ ...i, unread: false })))}>Mark all read</GlassButton>
    <GlassButton onClick={() => setItems((a) => [{ id: String(Date.now()), people: [{ name: 'Zoe Zed' }], action: 'came', time: new Date().toISOString(), unread: true }, ...a])}>New one</GlassButton>
    <GlassActivityFeed aria-label="Activity" className="max-w-md" hold items={items} onLoadMore={more ? async () => { await wait(300); setItems((a) => [...a, { id: 'old', people: [{ name: 'Old Man' }], action: 'made the place', time: '2025-01-02T10:00:00Z' }]); setMore(false) } : undefined} /><footer>foot</footer></div>
}
/** A bill: a month chosen, kept, taken away, sent. */
export const Bill = () => {
  const [month, setMonth] = kept<string | null>('month', null)
  const [sent, setSent] = useState('')
  return <form className={ink + ' max-w-sm'} onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassField name="month"><GlassFieldLabel>Billing month</GlassFieldLabel><GlassMonthPicker required min="2025-03" value={month} onValueChange={setMonth} /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
    <GlassField name="other"><GlassFieldLabel>Card expires</GlassFieldLabel><GlassMonthPicker defaultValue="2027-09" min="2026-12" className="w-full" /></GlassField>
    <GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton><State v={[month, sent]} /></form>
}
/** A quiz: points come in, somebody passes another, a new week. */
export const Quiz = () => {
  const [p, setP] = useState([['Ana Beridze', 980], ['Kwame Mensah', 870], ['Yuki Ono', 860], ['Priya Raman', 400], ['Mina Sato', 120], ['Jonas Weber', 90]] as [string, number][])
  return <div className={ink}><h1 className="text-xl font-semibold">Quiz</h1><div className="flex gap-2"><GlassButton onClick={() => setP((a) => a.map(([n, s]) => [n, n === 'Mina Sato' ? s + 800 : s]))}>Mina scores</GlassButton><GlassButton onClick={() => setP((a) => a.map(([n]) => [n, 0]))}>New week</GlassButton></div>
    <GlassLeaderboard aria-label="This week" podium max={5} className="max-w-md" items={p.map(([name, score]) => ({ id: name, name, score, change: 0, me: name === 'Mina Sato' }))} />
    <GlassLeaderboard aria-label="Two" podium className="max-w-md" items={p.slice(0, 2).map(([name, score]) => ({ id: name, name, score, href: '#' + name }))} /><footer>foot</footer></div>
}
/** Disk: files deleted, a bigger plan, full. */
export const Disk = () => {
  const [max, setMax] = useState(128e9)
  const [d, setD] = useState([{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }, { label: 'Mail', value: 3e6 }, { label: 'Trash', value: 0 }])
  return <div className={ink}><div className="flex flex-wrap gap-2"><GlassButton onClick={() => setD((a) => a.filter((x) => x.label !== 'Photos'))}>Delete photos</GlassButton><GlassButton onClick={() => setMax(256e9)}>Upgrade</GlassButton><GlassButton onClick={() => setMax(20e9)}>Small</GlassButton></div>
    <GlassStorageMeter label="iPhone" max={max} data={d} /><GlassStorageMeter label="Backup" tube={false} size="sm" max={max} data={[]} className="w-full" />
    <GlassWordCloud aria-label="Words" height={200} data={[{ label: 'quiet', value: 64 }, { label: 'breakfast', value: 41, tone: 'orange' }, { label: 'garden', value: 27, tone: 'green' }]} /><footer>foot</footer></div>
}
