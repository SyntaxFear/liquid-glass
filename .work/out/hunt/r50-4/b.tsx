import { useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const H = 36e5, NOW = Date.now()
const P = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Mina Sato', 'Leo Park'].map((name) => ({ name, href: '#' + name }))
const base: GlassActivityEntry[] = [
  ...P.map((p, i) => ({ id: 'l' + i, people: [p], action: 'liked Harbour plan', group: 'like', time: NOW - i * 60e3 - 60e3, unread: i === 0 })),
  { id: 'x', people: [P[2]], action: <>moved <a href="#boats">Boat list</a> to Done</>, time: NOW - 26 * H, body: 'More words', icon: <b>i</b>, tone: 'green' },
  ...P.slice(0, 3).map((p, i) => ({ id: 'c' + i, people: [p], action: 'commented', group: 'com', time: NOW - 27 * H - i * 60e3 })),
  ...Array.from({ length: 20 }, (_, i) => ({ id: 'o' + i, people: [P[i % 5]], action: `did ${i}`, time: NOW - (50 + i * 5) * H })),
]
export const AUsage = () => <GlassActivityFeed aria-label="Activity" items={[
    { id: '2', people: [{ name: 'Yuki Ono', src: '/people/yuki.jpg', href: '/people/yuki' }], action: <>moved <a href="/boats">Boat list</a> to Done</>, time: '2026-12-24T08:02' },
    { id: '1', people: [{ name: 'Ana Beridze' }], action: 'liked Harbour plan', group: 'like harbour', time: '2026-12-24T07:40' },
  ]} />
export function AHold() {
  const [items, set] = useState(base); const [n, setN] = useState(0); const [more, setMore] = useState(0); const [lab, setLab] = useState(false)
  return <div><style>{'html{scroll-padding-top:5rem}'}</style><GlassNavbar className="sticky top-2 z-20" ><span>Bar</span></GlassNavbar><button onClick={() => { setN(n + 1); set((a) => [{ id: 'n' + n, people: [P[3]], action: `new ${n}`, time: Date.now() }, ...a]) }}>add</button><button onClick={() => setLab(true)}>de</button><button onClick={() => set([])}>none</button>
    <div className="max-w-md"><GlassActivityFeed aria-label="Team" items={lab ? items.map((i) => ({ ...i, action: ({ who, count }: any) => <>{who} haben {count} Fotos hinzugefügt</> })) : items} hold labels={lab ? { fresh: (n) => `${n} neu`, others: (n) => `${n} weitere`, unread: 'Neu', empty: 'Noch nichts passiert.', loadMore: 'Mehr laden' } : undefined}
      onLoadMore={more < 2 ? () => new Promise<void>((r) => setTimeout(() => { setMore(more + 1); set((a) => [...a, ...Array.from({ length: 3 }, (_, i) => ({ id: `m${more}-${i}`, people: [P[0]], action: `old ${more}-${i}`, time: NOW - (300 + i) * H }))]); r() }, 300)) : undefined} /></div></div>
}
export const ANoDay = () => <GlassActivityFeed groupByDay={false} size="lg" items={base} />
const T = (id: string, name: string, score: number | null, x: object = {}) => ({ id, name, score, ...x })
export const LUsage = () => <GlassLeaderboard aria-label="This week" podium max={5} items={[{ id: 'ana', name: 'Ana Beridze', src: '/people/ana.jpg', score: 980, change: 2 }, { id: 'mina', name: 'Mina Sato', score: 402, me: true }]} />
export function LAll() {
  const [s, setS] = useState(100)
  const items = [T('me', 'Nino Me', s, { me: true, change: -1, onSelect: () => log('sel')('me') }), T('a', 'Ann', 980, { change: 2, href: '#ann' }), T('b', 'Bob', 900, { change: 0 }), T('c', 'Cem', 900), T('d', 'Dan', 800, { description: 'Team two' }), T('e', 'Eva', 700), T('f', 'Fay', 600), T('g', 'Gus', null)]
  return <div className="w-full max-w-md"><button onClick={() => setS(950)}>win</button><button onClick={() => setS(650)}>some</button><GlassLeaderboard aria-label="Week" podium max={5} items={items} /><GlassLeaderboard aria-label="Flat" items={items} /></div>
}
export const LTimes = () => <><GlassLeaderboard aria-label="Times" goodWhen="down" variant="bare" size="lg" format={(s) => `${s} s`} items={[T('a', 'Ann', 12), T('b', 'Bob', 9), T('c', 'Cem', null)]} /><GlassLeaderboard aria-label="Leer" items={[]} labels={{ empty: 'Noch niemand hat Punkte.' }} /><div className="w-[350px]"><GlassLeaderboard aria-label="Nine" podium items={[T('a', 'Ann', 123456789), T('b', 'Bob', 123456788), T('c', 'Cem', 123456787)]} /><GlassLeaderboard aria-label="Comp" podium format={{ notation: 'compact' }} items={[T('a', 'Ann', 1234567890), T('b', 'Bob', 3)]} /></div></>
const wait = (ms: number, bad?: boolean) => new Promise<void>((r, j) => setTimeout(bad ? () => j(new Error('no')) : r, ms))
export function SUsage() {
  const people = P.map((p, i) => ({ id: i, name: p.name, photo: undefined }))
  return <><p>Page</p><GlassShareSheet onOpenChange={log('opened')}>
  <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
  <GlassShareSheetContent title="Harbour walk" url="/walks/harbour" image="/walks/harbour.jpg" text="Look">
    <GlassShareSheetRow label="People">
      {people.map((person) => <GlassShareSheetTarget key={person.id} label={person.name} src={person.photo} shape="circle" onSelect={() => log('sent')(person.id)} />)}
      <GlassShareSheetTarget label="Slow" shape="circle" onSelect={() => { log('slow')(1); return wait(600) }} />
      <GlassShareSheetTarget label="Fails" shape="circle" errorLabel="Nope" onSelect={() => { log('fails')(1); return wait(300, (w.fails?.length ?? 1) < 2) }} />
      <GlassShareSheetTarget label="Stays" shape="circle" onSelect={(e: any) => e.preventDefault()} />
      <GlassShareSheetTarget label="Off" disabled onSelect={log('off')} />
    </GlassShareSheetRow>
    <GlassShareSheetRow label="Apps">
      <GlassShareSheetTarget label="Mail" icon={<b>M</b>} color="#1e6ef4" href="#mail" />
      <GlassShareSheetMore />
    </GlassShareSheetRow>
    <GlassShareSheetActions>
      <GlassShareSheetCopy onCopied={log('oncopied')} />
      <GlassShareSheetAction label="Print" icon={<b>P</b>} onSelect={() => log('print')(1)} />
    </GlassShareSheetActions>
  </GlassShareSheetContent>
</GlassShareSheet></>
}
export function MAll() {
  const [n, setN] = useState(0)
  const d = [{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]
  const eight = 'ABCDEFGH'.split('').map((label, i) => ({ label, value: (9 - i) * 1e9 })).concat([{ label: 'Own', value: 1e6, tone: 'red' } as any])
  return <div className="grid max-w-md gap-6"><GlassStorageMeter label="iPhone" max={128e9} data={d.slice(n)} /><button onClick={() => setN(1)}>drop</button>
    <GlassStorageMeter aria-label="Eight" max={100e9} data={eight} /><GlassStorageMeter aria-label="Over" max={5} data={[{ label: 'Seats', value: 7 }]} format={(v) => `${v} seats`} freeLabel={null} valueLabel={(a, b) => `${a} / ${b}`} tube={false} size="lg" />
    <GlassStorageMeter aria-label="None" max={0} data={d} emptyLabel="Leer" /></div>
}
