import { useEffect, useRef, useState } from 'react'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'

const useLate = <T,>(before: T, after: T, ms = 900) => { const [v, set] = useState(before); useEffect(() => { const t = setTimeout(() => set(after), ms); return () => clearTimeout(t) }, []); return [v, set] as const }
// Places that come from the server, and are filtered.
const DOCS = [{ id: 'a', label: 'Dr Ott', lat: 48.21, lng: 16.37 }, { id: 'b', label: 'Dr Pal', lat: 47.07, lng: 15.44 }, { id: 'c', label: 'Dr Rey', lat: 47.8, lng: 13.05 }]
export function LateMap() {
  const [places, set] = useLate<typeof DOCS>([], DOCS)
  const [view, setView] = useState('')
  return <div className="w-full max-w-xl"><GlassMap aria-label="Doctors" places={places} defaultSelected="b" onValueChange={(v) => setView(`${v.lat.toFixed(2)} ${v.lng.toFixed(2)} ${v.zoom.toFixed(1)}`)} /><p data-v="">{view}</p><GlassSoftButton onClick={() => set([{ id: 'x', label: 'Dr Far', lat: 40.4, lng: -3.7 }, { id: 'y', label: 'Dr Near', lat: 41.4, lng: 2.17 }])}>In Spain</GlassSoftButton></div>
}
export function LateWheel() {
  const [o] = useLate<string[]>([], ['Kitchen', 'Hall', 'Attic'])
  const [sent, setSent] = useState('')
  const [v, setV] = useState<string | number | null>('Hall')
  return <GlassForm className="w-80" onSubmit={async (x: object) => setSent(JSON.stringify(x))}>
    <GlassField name="room"><GlassFieldLabel>Room</GlassFieldLabel><GlassWheelPicker options={o} /></GlassField>
    <GlassField name="other"><GlassFieldLabel>Other</GlassFieldLabel><GlassWheelPicker options={o} value={v} onValueChange={setV} /></GlassField>
    <GlassField name="ask"><GlassFieldLabel>Ask</GlassFieldLabel><GlassWheelPicker options={o} defaultValue={null} required /><GlassFieldError match="valueMissing">Choose.</GlassFieldError></GlassField>
    <GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit><p data-v="">{sent}</p></GlassForm>
}
const T0: GlassGanttTask[] = [{ value: 'a', label: 'Dig', start: '2026-10-12', end: '2026-10-16' }, { value: 'b', label: 'Pour', start: '2026-10-19', end: '2026-10-21', after: 'a' }]
export function LateGantt() {
  const [t, set] = useLate<GlassGanttTask[]>([], T0)
  return <GlassPanel className="w-full max-w-2xl p-4"><GlassGanttChart aria-label="Pool" tasks={t} onTasksChange={set} now="2026-10-14" /><GlassSoftButton onClick={() => set((x) => [...x, { value: 'c', label: 'Fill with water', start: '2027-01-11', end: '2027-02-02', after: 'b' }])}>Add</GlassSoftButton><GlassSoftButton onClick={() => set((x) => x.slice(1))}>Take</GlassSoftButton><p data-v="">{t.map((x) => `${x.value} ${x.start} ${x.end}`).join('|')}</p></GlassPanel>
}
export function Funnels() {
  const [d, set] = useLate([{ label: 'Came', value: null as number | null }, { label: 'Swam', value: null }, { label: 'Came again', value: null }], [{ label: 'Came', value: 900000 }, { label: 'Swam', value: 3 }, { label: 'Came again', value: 0 }])
  return <div className="w-full max-w-lg"><GlassFunnelChart aria-label="Swimmers" data={d} /><GlassSoftButton onClick={() => set((x) => [...x, { label: 'Brought a friend', value: 2 }])}>Add</GlassSoftButton><GlassFunnelChart className="mt-4" aria-label="None" data={[{ label: 'Came', value: 0 }, { label: 'Swam', value: 0 }]} /></div>
}
export function Follow() {
  const [state, setState] = useState<'no' | 'asked' | 'yes'>('no')
  const [sure, setSure] = useState(false)
  return <><GlassFollowButton aria-label="Follow Mira" pressed={state !== 'no'} pressedLabel={state === 'asked' ? 'Requested' : 'Following'} onPressedChange={(on, details) => { if (on) { setState('asked'); setTimeout(() => setState('yes'), 1200) } else { details.cancel(); setSure(true) } }} /><p data-v="">{state}</p>
    <GlassDialog open={sure} onOpenChange={setSure}><GlassDialogContent><GlassDialogTitle>Stop following Mira?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setState('no')}>Stop</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></>
}
const wav = (s: number) => { const n = 8000 * s, b = new ArrayBuffer(44 + n), v = new DataView(b); const w = (o: number, t: string) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); new Uint8Array(b, 44).fill(128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
const WORDS: Record<string, { time: number; text: string }[]> = { a: Array.from({ length: 12 }, (_, i) => ({ time: i / 2, text: `First song, line ${i + 1}` })), b: Array.from({ length: 12 }, (_, i) => ({ time: i / 2, text: `Second song, line ${i + 1}` })) }
export function Songs() {
  const audio = useRef<HTMLAudioElement>(null)
  const [tracks] = useState(() => [{ id: 'a', title: 'First', artist: 'Us', src: wav(6) }, { id: 'b', title: 'Second', artist: 'Us', src: wav(6) }])
  const [now, setNow] = useState('a')
  return <div className="flex w-full max-w-md flex-col gap-4"><GlassPlaylist ref={audio} tracks={tracks} value={now} onValueChange={setNow} className="w-full" /><GlassLyrics media={audio} lines={WORDS[now]} className="h-48 w-full" /></div>
}
type Part = { id: string; name: string; n: number; children?: Part[] }
const PARTS: Part[] = [{ id: 'f', name: 'Frame', n: 3, children: [{ id: 'f1', name: 'Bolt', n: 12 }, { id: 'f2', name: 'Bracket', n: 2 }] }, { id: 'w', name: 'Wheel', n: 2, children: [{ id: 'w1', name: 'Bolt, short', n: 8 }, { id: 'w2', name: 'Tyre', n: 2 }] }]
const PCOLS: GlassTreeTableColumn<Part>[] = [{ accessor: 'name', header: 'Part' }, { accessor: 'n', header: 'Number', align: 'end', width: 90 }]
export function Search() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<string[]>([])
  const hit = (p: Part): Part[] => { const kids = p.children?.flatMap(hit); return p.name.toLowerCase().includes(q.toLowerCase()) ? [p] : kids?.length ? [{ ...p, children: kids }] : [] }
  const data = q ? PARTS.flatMap(hit) : PARTS
  return <div className="w-full max-w-md"><GlassInput aria-label="Search" value={q} onValueChange={setQ} /><GlassTreeTable aria-label="Parts" className="mt-3" columns={PCOLS} data={data} expanded={q ? data.map((d) => d.id) : open} onExpandedChange={setOpen} selectable /></div>
}
export function Masonry() {
  const [tab, setTab] = useState('a')
  const [src, setSrc] = useState<string>()
  useEffect(() => { const t = setTimeout(() => setSrc(`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300"><rect width="200" height="300" fill="teal"/></svg>')}`), 800); return () => clearTimeout(t) }, [])
  const grid = <GlassMasonryGrid className="mt-4 gap-3" columnWidth={160}>{Array.from({ length: 9 }, (_, i) => <GlassPanel key={i} className="overflow-clip"><img src={i % 3 ? undefined : src} alt="" className="w-full" /><p className="p-3">{'Words '.repeat((i * 7) % 11 + 1)}</p></GlassPanel>)}</GlassMasonryGrid>
  return <div className="w-full"><GlassTabs aria-label="View" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'List' }, { value: 'b', label: 'Board' }]} /><div hidden={tab !== 'b'}>{grid}</div>{tab === 'a' && <p>Nothing here</p>}</div>
}
export function Clocks() {
  const [at, setAt] = useState<string>('2026-10-25T00:30Z')
  return <div className="flex w-full max-w-md flex-col gap-4"><GlassWorldClock aria-label="Twice" at={at} home="Europe/Paris" cities={[{ timeZone: 'Europe/Paris', name: 'Ann' }, { timeZone: 'Europe/Paris', name: 'Bo' }, { timeZone: 'Asia/Kathmandu' }, { timeZone: 'Nowhere/Land' }, { timeZone: 'America/Argentina/Buenos_Aires' }]} /><GlassFlipClock at={at} timeZone="Europe/Paris" label="Paris" /><GlassSoftButton onClick={() => setAt('2026-10-25T01:30Z')}>An hour on</GlassSoftButton></div>
}
export function Papers() {
  return <div className="flex flex-wrap items-start gap-4"><GlassReceipt title="Kiosk" currency="JPY" items={[{ id: 'a', title: 'Tea', price: 130, quantity: 3 }, { id: 'b', title: 'Kelp, 0.35 kg', price: 1200, quantity: 0.35 }]} adjustments={[{ label: 'Coupon', amount: -50 }]} payments={[{ label: 'Cash', amount: 1000 }, { label: 'Change', amount: -240 }]} /><GlassReceipt title="Returned" items={[{ id: 'a', title: 'Kettle', price: -39.9 }]} /><GlassReceipt title="No things yet" items={[]} /></div>
}
export function Editors() {
  const [v, setV] = useState('a {\r\n\tcolor: red;\r\n}\r\n')
  const [tab, setTab] = useState('css')
  const [texts, setTexts] = useState<Record<string, string>>({ css: 'a { color: red }', js: 'const a = 1', html: '<p>Hello</p>' })
  return <div className="flex w-full max-w-lg flex-col gap-4"><GlassTabs aria-label="File" value={tab} onValueChange={setTab} options={['css', 'js', 'html'].map((x) => ({ value: x, label: x }))} /><GlassCodeEditor title={`main.${tab}`} lang={tab} value={texts[tab]} onValueChange={(t) => setTexts((a) => ({ ...a, [tab]: t }))} /><GlassCodeEditor aria-label="crlf" lang="css" value={v} onValueChange={setV} wrap problems={[{ line: 2, message: 'Use a token.' }, { line: 99, message: 'Gone.' }]} /><p data-v="">{JSON.stringify(v)}</p></div>
}
export function Cookies() {
  const { choice, ask, forget } = useCookieConsent()
  return <div><p data-v="">{JSON.stringify(choice)}</p><GlassSoftButton onClick={ask}>Ask</GlassSoftButton><GlassSoftButton onClick={forget}>Forget</GlassSoftButton><GlassCookieConsent categories={[{ id: 'necessary', label: 'Necessary', required: true }]} /></div>
}
export function Menu() {
  const [bad, setBad] = useState('nobody')
  return <div className="flex justify-end p-4"><GlassUserMenu details user={{ name: 'Wilhelmina van der Kloosterboer-Hoogenraad', email: 'wilhelmina.vanderkloosterboer@example.com', src: '/gone.jpg', status: 'away' }}><GlassMenuSub><GlassMenuSubTrigger>Status</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => setBad('away')}>Away</GlassMenuItem><GlassMenuItem onSelect={() => setBad('here')}>Here</GlassMenuItem></GlassMenuSubContent></GlassMenuSub><GlassMenuItem>Settings</GlassMenuItem></GlassUserMenu><p data-v="">{bad}</p></div>
}
export function Foot() {
  return <div className="flex min-h-dvh flex-col"><p>Short page</p><GlassFooter className="mt-auto" variant="glass"><GlassFooterBrand asChild><a href="#home">Blood bank</a></GlassFooterBrand><GlassFooterLinks>{['Give', 'Visit', 'Help', 'About', 'More'].map((t) => <GlassFooterGroup key={t} title={t} defaultOpen={t === 'Visit'}>{Array.from({ length: 4 }, (_, i) => <GlassFooterLink key={i} href={`#${t}${i}`} current={t === 'Visit' && i === 1}>{t} link {i + 1}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks><GlassFooterEnd>© 2026</GlassFooterEnd></GlassFooter></div>
}
