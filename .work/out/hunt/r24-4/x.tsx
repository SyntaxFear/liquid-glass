import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (x: any) => ((window as any).lg ??= []).push(x)
// Words counted out of a text that one writes, and a word pressed filters
export function Words() {
  const [text, setText] = useState('quiet quiet quiet garden garden breakfast view view rain'), [on, setOn] = useState<number | null>(null)
  const data = useMemo(() => Object.entries(text.split(/\s+/).filter(Boolean).reduce<Record<string, number>>((n, w) => ({ ...n, [w]: (n[w] ?? 0) + 1 }), {})).map(([label, value]) => ({ label, value })), [text])
  return <GlassCard className="w-full max-w-lg p-5"><textarea id="t" className="w-full border" value={text} onChange={(e) => setText(e.target.value)} /><GlassWordCloud aria-label="Words" data={data} height={200} active={on} onActiveChange={setOn} /><output id="o">{on === null ? 'none' : data[on]?.label}</output></GlassCard>
}
const N = 6e4, NOW = Date.now()
const E = (i: number, ago: number, more?: Partial<GlassActivityEntry>): GlassActivityEntry => ({ id: String(i), people: [{ name: ['Ana', 'Ben', 'Chi', 'Dee', 'Eli'][Math.abs(i) % 5] }], action: 'did ' + i, time: NOW - ago * N, ...more })
export function Feed() {
  const [items, setItems] = useState<GlassActivityEntry[]>([]), [tab, setTab] = useState('all'), n = useRef(10), [more, setMore] = useState(true)
  useEffect(() => { void wait(200).then(() => setItems([E(5, 5, { unread: true }), E(4, 60, { group: 'g', action: 'liked it' }), E(3, 70, { group: 'g', action: 'liked it' }), E(2, 80, { group: 'g', action: 'liked it' }), E(1, 90, { group: 'g', action: 'liked it' }), E(0, 3000)])) }, [])
  const shown = tab === 'all' ? items : items.filter((i) => i.unread)
  return <div className="max-w-md"><button id="unread" onClick={() => setTab(tab === 'all' ? 'unread' : 'all')}>{tab}</button><button id="read" onClick={() => setItems((l) => l.map((i) => ({ ...i, unread: false })))}>Read all</button><button id="new" onClick={() => setItems((l) => [E(n.current++, 0, { unread: true, time: Date.now() }), ...l])}>New</button>
    <GlassActivityFeed aria-label="Activity" hold items={shown} onLoadMore={more ? async () => { log('more'); await wait(200); setItems((l) => [...l, E(-1, 4000), E(-2, 5000)]); setMore(false) } : undefined} /></div>
}
export function Board() {
  const [s, setS] = useState<Record<string, number | null>>({ Ana: 50, Ben: 40, Chi: 30, Dee: 20, Eli: 10, Fay: null }), [who, setWho] = useState('')
  const add = (k: string, n: number) => setS((x) => ({ ...x, [k]: (x[k] ?? 0) + n }))
  return <div className="max-w-md"><GlassButton onClick={() => add('Fay', 45)}>Fay up</GlassButton><GlassButton onClick={() => add('Dee', 25)}>Dee up</GlassButton><output id="o">{who}</output><GlassLeaderboard aria-label="Week" podium max={4} items={Object.entries(s).map(([name, score]) => ({ id: name, name, score, me: name === 'Eli', onSelect: () => { log(name); setWho(name) } }))} /></div>
}
function tune(hz: number, sec: number) {
  const rate = 8000, size = rate * sec | 0, wav = new DataView(new ArrayBuffer(44 + size)), head = [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size]
  head.forEach((w, i) => wav.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < size; i++) wav.setUint8(44 + i, 128 + 5 * Math.sin(i * hz / 1000)); return URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }))
}
const T = (a: string, len: number) => ['one', 'two', 'three'].map((t, i) => ({ id: a + t, title: `${a} ${t}`, artist: a, src: typeof window === 'undefined' ? '' : tune(300 + i * 50, len), duration: len }))
export function Music() {
  const [albums] = useState(() => ({ Long: T('Long', 30), Short: T('Short', 2) }) as Record<string, ReturnType<typeof T>>), [a, setA] = useState('Long'), [song, setSong] = useState<string | null>(null), audio = useRef<HTMLAudioElement>(null)
  return <div className="max-w-sm">{Object.keys(albums).map((k) => <button key={k} id={k} className="px-3" onClick={() => setA(k)}>{k}</button>)}<GlassPlaylist ref={audio} tracks={albums[a]} title={a} value={song} onValueChange={(id) => { log(id); setSong(id) }} /><output id="o">{song ?? 'none'}</output></div>
}
export function Own() { const [t] = useState(() => T('Short', 2)); return <GlassPlaylist tracks={t} title="Own" onValueChange={(id) => log(id)} className="h-80 max-w-sm" /> }
export function Tabs3() {
  const all = [E(5, 5), E(4, 60), E(3, 70), E(2, 80)], [who, setWho] = useState('Dee')
  return <div className="max-w-md">{['All', 'Dee', 'Chi'].map((k) => <button key={k} id={k} className="px-2" onClick={() => setWho(k)}>{k}</button>)}<GlassActivityFeed key={who} aria-label="Activity" hold items={all.filter((i) => who === 'All' || i.people[0].name === who)} /></div>
}
export function Long() { return <GlassActivityFeed aria-label="Many" items={['Ana', 'Ben', 'Chi', 'Dee', 'Eli', 'Fay'].map((name, i) => ({ id: String(i), people: [{ name }], action: 'liked it', group: 'g', time: NOW - i }))} /> }
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassDock } from '@/components/liquid-glass/glass-dock'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
const t2 = [{ value: 'a', label: 'Dach', start: '2026-10-12', end: '2026-10-16' }]
export function Limits() {
  return <div className="grid max-w-3xl gap-3"><GlassMaskedInput aria-label="Off" mask="##-##" defaultValue="12" disabled /><GlassMaskedInput aria-label="Read" mask="##-##" defaultValue="1234" readOnly />
    <GlassDock aria-label="None">{null}</GlassDock><GlassGanttChart aria-label="No plan" tasks={[]} empty="Nichts geplant" /><GlassGanttChart aria-label="Fest" locale="de" readOnly tasks={t2} onTasksChange={() => log('moved')} />
    <GlassFlowDiagram data={[]} empty="Leer" /><GlassOrgChart items={[]} empty="Niemand" /><GlassLeaderboard items={[]} labels={{ empty: 'Noch niemand' }} /><GlassWordCloud data={[]} empty="Keine Wörter" /><GlassActivityFeed items={[]} labels={{ empty: 'Noch nichts' }} /><GlassPlaylist tracks={[]} title="Lieder" labels={{ empty: 'Keine Lieder' }} /><GlassCommentThread comments={[]} labels={{ write: 'Schreiben', empty: 'Keine Kommentare', send: 'Senden' }} onSend={() => {}} /><GlassJsonViewer data={undefined} title="leer.json" />
    <form onSubmit={(e) => { e.preventDefault(); log([...new FormData(e.currentTarget).entries()].join('|')) }}><GlassTransferList aria-label="Team" name="team" required fromLabel="Alle" toLabel="Team" options={[{ value: 'x', label: 'Xaver' }, { value: 'y', label: 'Yara' }]} /><button id="send">Senden</button></form>
    <GlassTransferList aria-label="Nur lesen" readOnly defaultValue={['x']} options={[{ value: 'x', label: 'Xenia' }, { value: 'y', label: 'Yvo' }]} onValueChange={() => log('changed')} /></div>
}
