import { useState } from 'react'

import { GlassActivityFeed, type GlassActivityEntry, type GlassActivityFeedProps } from '@/components/liquid-glass/glass-activity-feed'

const w = (typeof window === 'undefined' ? {} : window) as any
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
const one = (id: string, name: string, more: Partial<GlassActivityEntry> = {}): GlassActivityEntry => ({ id, people: [{ name }], action: 'did it', time: '2020-03-04T10:20', ...more })

const LIST: GlassActivityEntry[] = [
  one('a b', 'Ana', { action: <>liked <a href="#x">Plan</a></>, group: 'like', time: '2020-03-04T15:00', unread: false }),
  one('b', 'Kwame', { group: 'like', time: '2020-03-04T14:00', unread: true }),
  one('c', 'Ana', { group: 'like', time: '2020-03-04T13:00' }),
  one('d', 'Yuki', { group: 'like', time: '2020-03-04T12:00' }),
  one('e', 'Priya', { group: 'like', time: '2020-03-04T11:00' }),
  one('f', 'Jonas', { group: 'other', body: 'Words under it', icon: <svg viewBox="0 0 24 24" />, tone: 'red' }),
  one('g', 'Mina', { group: 'other', time: undefined, action: ({ who, count }) => <>Moved {count} times by {who}.</> }),
  one('h', 'Omar', { time: '2020-03-02T09:00' }),
  one('i', 'Lena', { time: '2020-03-02' }),
  one('j', 'Tariq', { time: 'once' }),
]
/** Kept as an app would: `window.set` puts entries in. */
const Live = ({ begin = LIST, ...props }: Partial<GlassActivityFeedProps> & { begin?: GlassActivityEntry[] }) => {
  const [items, set] = useState(begin)
  w.set = set
  w.one = one
  return <GlassActivityFeed aria-label="Activity" items={items} {...props} />
}
export const Basic = () => <Live />
export const Hold = () => <Live hold />
export const Flat = () => <Live groupByDay={false} size="sm" />
export const Many = () => <Live begin={Array.from({ length: 80 }, (_, i) => one(`${i}`, `Person ${i}`, { time: Date.UTC(2020, 2, 4, 10, 20) - i * 36e5, group: `${Math.floor(i / 5)}` }))} />
export const Empty = () => <Live begin={[]} hold />
export const Nobody = () => <Live begin={[one('x', '', { people: [], action: 'The door opened' })]} />
const LONG = 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogoch'
export const Long = () => <Live className="w-64" size="lg" begin={[1, 2, 3, 4, 5].map((i) => one(`${i}`, `${LONG} ${i}`, { action: LONG, body: LONG, group: 'x', unread: true }))} />
export const Three = () => <Live begin={[one('x', '', { people: [{ name: 'Ana', href: '#ana' }, { name: 'Bo' }, { name: 'Cy' }] })]} />
export const German = () => <Live locale="de" labels={{ others: (n) => `${n} weitere`, unread: 'Neu' }} />
/** The same day out of order, twice. */
export const Mixed = () => <Live begin={[one('1', 'Ana'), one('2', 'Bo', { time: '2020-01-01T10:00' }), one('3', 'Cy')]} />
export const More = () => {
  const [items, set] = useState(LIST.slice(0, 7))
  const [more, setMore] = useState(true)
  return (
    <GlassActivityFeed
      aria-label="Activity"
      hold
      items={items}
      onLoadMore={
        more
          ? async () => {
              await wait(120)
              set(LIST)
              setMore(false)
            }
          : undefined
      }
    />
  )
}
