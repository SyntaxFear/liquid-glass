import { useEffect, useRef, useState } from 'react'
import { addDays } from '@ui-sdk/react/date'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassVirtualList, createVirtualListController } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle, GlassControlButton } from '@/components/liquid-glass/glass-control-center'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
const w = window as any
const later = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(() => r(v as T), ms))
const I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>

// A clinic: the doctor is changed, the times come from the server; a time may be gone when it is asked for.
const TIMES: Record<string, string[]> = { ana: ['09:00', '10:00', '15:30'], bo: ['10:00', '18:00'] }
export const Clinic = () => {
  const [doc, setDoc] = useState('ana'), [slots, setSlots] = useState<string[]>([]), [wait, setWait] = useState(true), [v, set] = useState<string | null>(null), [note, setNote] = useState('')
  useEffect(() => { let on = true; setWait(true); setSlots([]); later(500).then(() => { if (on) { setSlots([1, 3, 4, 8].flatMap((d) => TIMES[doc].map((t) => `${addDays('2026-10-16', d)}T${t}`))); setWait(false) } }); return () => { on = false } }, [doc])
  w.v = v
  const book = async () => { await later(400); if (v?.endsWith('10:00')) { setSlots((s) => s.filter((x) => x !== v)); setNote('Taken meanwhile') } else setNote('Booked ' + v) }
  return <main className="p-4 flex flex-col gap-4"><GlassTabs aria-label="Doctor" value={doc} onValueChange={setDoc} options={[{ value: 'ana', label: 'Ana' }, { value: 'bo', label: 'Bo' }]} /><GlassBookingSlots aria-label="Visit" today="2026-10-16" loading={wait} slots={slots} value={v} onValueChange={(x) => { set(x); setNote('') }} /><GlassSoftButton onClick={book}>Book</GlassSoftButton><p role="status">{note}</p></main>
}
// An address book: a filter, another order, one removed; a new one goes to the top.
export const Book = () => {
  const [all, setAll] = useState(() => Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Person ${i}` }))), [q, setQ] = useState(''), [list] = useState(createVirtualListController), [up, setUp] = useState(true)
  const seen = all.filter((x) => x.name.includes(q)); const rows = up ? seen : [...seen].reverse(); w.n = rows.length
  return <main className="p-4 flex flex-col gap-3 max-w-md"><GlassInput aria-label="Filter" value={q} onValueChange={(x: string) => setQ(x)} /><div className="flex gap-2"><GlassSoftButton onClick={() => { setUp(!up); list.scrollTo(0) }}>Turn</GlassSoftButton><GlassSoftButton onClick={() => { setAll((a) => [...a, { id: a.length + 9000, name: 'New one' }]); requestAnimationFrame(() => list.scrollTo(5000)) }}>Add</GlassSoftButton></div><GlassVirtualList aria-label="People" className="h-80" items={rows} itemKey={(x) => x.id} controller={list} empty="Nobody">{(x) => <GlassItem title={x.name} actions={<GlassSoftButton size="sm" onClick={() => setAll((a) => a.filter((y) => y.id !== x.id))}>Remove</GlassSoftButton>} />}</GlassVirtualList></main>
}
// Two settings to compare, saved on the server once let go.
export const Sound = () => {
  const [ab, setAb] = useState<'a' | 'b'>('a'), [v, set] = useState({ a: [0, 0, 0, 0, 0, 0], b: [6, 4, 0, 0, 2, 5] }); w.saved ??= []
  return <main className="p-4 flex flex-col gap-3"><GlassTabs aria-label="Set" value={ab} onValueChange={setAb} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} /><GlassEqualizer aria-label="Eq" value={v[ab]} onValueChange={(x) => set((o) => ({ ...o, [ab]: x }))} onValueCommit={(x) => { w.saved.push(ab + x.join()) }} /><GlassSoftButton onClick={() => later(400).then(() => set((o) => ({ ...o, [ab]: [0, 0, 0, 0, 0, 0] })))}>Flat</GlassSoftButton><output>{JSON.stringify(v)}</output></main>
}
// Karaoke with a clock of the page's own; the next song has other words.
const SONGS = [Array.from({ length: 30 }, (_, i) => ({ time: i, text: `First song, line ${i}` })), Array.from({ length: 12 }, (_, i) => ({ time: i * 1.5, text: `Second song, line ${i}` }))]
export const Karaoke = () => {
  const [song, setSong] = useState(0), [t, setT] = useState(0), [on, setOn] = useState(false)
  useEffect(() => { if (!on) return; const i = setInterval(() => setT((x) => x + 0.1), 50); return () => clearInterval(i) }, [on])
  return <main className="p-4 flex flex-col gap-3 max-w-sm"><GlassLyrics lines={SONGS[song]} value={t} onValueChange={setT} className="h-60" /><GlassSoftButton onClick={() => setOn(!on)}>Run</GlassSoftButton><GlassSoftButton onClick={() => { setSong(1 - song); setT(0) }}>Next song</GlassSoftButton></main>
}
// Counts that go on while they are read, and a filter with fewer steps.
export const Live = () => {
  const [n, set] = useState(0), [short, setShort] = useState(false); useEffect(() => { const i = setInterval(() => set((x) => x + 1), 400); return () => clearInterval(i) }, [])
  const d = [{ label: 'Visited', value: 1000 + n * 7 }, { label: 'Added', value: 400 + n * 3 }, { label: 'Address', value: 220 + n * 2 }, { label: 'Paid', value: 90 + n }]
  return <main className="p-4 max-w-lg"><GlassFunnelChart aria-label="Now" data={short ? d.slice(0, 2) : d} onActiveChange={(i) => { w.active = i }} /><GlassSoftButton onClick={() => setShort(!short)}>Fewer</GlassSoftButton></main>
}
// The list comes from the server; a new one is made there and gone over to; the open one is left.
export const Spaces = () => {
  const [list, setList] = useState<{ value: string; name: string; detail?: string }[]>([]), [v, set] = useState<string | null>(null)
  useEffect(() => { later(500).then(() => { setList([{ value: 'a', name: 'Alpha' }, { value: 'b', name: 'Beta' }]); set('a') }) }, []); w.v = v
  return <main className="p-4 flex gap-3"><GlassWorkspaceSwitcher workspaces={list} value={v} onValueChange={async (x) => { await later(500); if (x === 'b') throw new Error('no'); set(x) }} onAdd={async () => { await later(400); setList((l) => [...l, { value: 'c', name: 'Gamma', detail: 'New' }]); set('c') }} /><GlassSoftButton onClick={() => { setList((l) => l.filter((x) => x.value !== v)); set(list.find((x) => x.value !== v)?.value ?? null) }}>Leave</GlassSoftButton></main>
}
// Answers of a server, one tab each.
export const Api = () => {
  const [tab, setTab] = useState('user'), [d, set] = useState<any>(undefined), [n, setN] = useState(0)
  useEffect(() => { let on = true; later(300).then(() => on && set(tab === 'user' ? { user: { name: 'Ana', tags: ['a', 'b'], at: n } } : [{ id: n, error: { code: 42 } }])); return () => { on = false } }, [tab, n])
  return <main className="p-4 flex flex-col gap-3 max-w-md"><GlassTabs aria-label="Answer" value={tab} onValueChange={setTab} options={[{ value: 'user', label: 'User' }, { value: 'errors', label: 'Errors' }]} /><GlassJsonViewer title={`${tab}.json`} data={d ?? null} defaultExpanded={2} /><GlassSoftButton onClick={() => setN(n + 1)}>Again</GlassSoftButton></main>
}
// The page's own words change with it, and its direction.
const HI: Record<string, string> = { en: 'Hello', ar: 'مرحبا', de: 'Hallo' }
export const Site = () => {
  const [l, set] = useState('en'); useEffect(() => { document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr' }, [l])
  return <main className="p-4"><header className="flex items-center justify-between"><h1>{HI[l]}</h1><GlassLanguageSwitcher languages={['en', 'de', 'ar']} value={l} onValueChange={(x) => later(250).then(() => set(x))} align="end" /></header><footer className="pt-96"><GlassLanguageSwitcher variant="plain" side="top" languages={['en', 'de', 'ar']} display="code" value={l} onValueChange={set} /></footer></main>
}
// Lamps of a house: each change is told to a server that answers after 200 ms; one goes offline.
export const House = () => {
  const [s, set] = useState({ lamp: 50, on: true, door: false }), [off, setOff] = useState(false); w.s = s
  const send = (x: Partial<typeof s>) => { w.sent = (w.sent ?? 0) + 1; later(200).then(() => set((o) => ({ ...o, ...x }))) }
  return <main className="p-4 flex flex-col items-start gap-3"><GlassControlCenter aria-label="House"><GlassControlSlider label="Lamp" icon={I} value={s.lamp} onValueChange={(lamp) => send({ lamp })} onValueCommit={(x) => { w.commit = x }} disabled={off} /><GlassControlToggle columns={2} label="Heating" description={s.on ? 'On' : 'Off'} icon={I} pressed={s.on} onPressedChange={(on) => send({ on })} disabled={off} /><GlassControlToggle label="Door" icon={I} pressed={s.door} onPressedChange={(door) => send({ door })} /><GlassControlButton label="All off" icon={I} onClick={() => send({ lamp: 0, on: false, door: false })} /></GlassControlCenter><GlassSoftButton onClick={() => setOff(!off)}>Offline</GlassSoftButton></main>
}
// Invoices: a list, and the one that is chosen in a dialog; the second fails once.
const doc = (n: number): GlassPdfDocument => ({ numPages: n, getPage: async (k: number) => ({ getViewport: ({ scale }: any) => ({ width: 420 * scale, height: 594 * scale, transform: [scale, 0, 0, -scale, 0, 594 * scale] }), render: ({ canvas }: any) => { const c = canvas.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 9999, 9999); c.fillStyle = '#000'; c.font = '60px sans-serif'; c.fillText(`${n}/${k}`, 40, 120); return { promise: Promise.resolve(), cancel() {} } }, getTextContent: async () => ({ items: [], styles: {} }) }) }) as any
export const Invoices = () => {
  const [src, set] = useState<string | null>(null), tries = useRef(0)
  return <main className="p-4 flex gap-2">{['1', '2', '7'].map((n) => <GlassSoftButton key={n} onClick={() => set(n)}>{`Invoice ${n}`}</GlassSoftButton>)}<GlassDialog open={!!src} onOpenChange={(o) => !o && set(null)}><GlassDialogContent className="max-w-xl"><GlassDialogTitle>{`Invoice ${src}`}</GlassDialogTitle><GlassPdfViewer className="h-96" src={src} load={async ({ src }) => { await later(300); if (src === '2' && !tries.current++ < 2) throw new Error('offline'); return doc(+src) }} /><GlassSoftButton onClick={() => set(src === '7' ? '1' : '7')}>Other</GlassSoftButton></GlassDialogContent></GlassDialog></main>
}
// Sending abroad: the country says which fields there are; the browser's place fills it in late.
export const Post = () => {
  const [c, set] = useState<string | null>(null), [sent, setSent] = useState(''); useEffect(() => { later(1300).then(() => set((x) => x ?? 'PT')) }, []); w.v = c
  return <form className="p-4 flex max-w-sm flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}><GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required value={c} onValueChange={set} suggested={['PT', 'ES']} clearLabel="Clear" className="w-full" /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>{c === 'US' && <GlassField name="state"><GlassFieldLabel>State</GlassFieldLabel><GlassInput className="w-full" /></GlassField>}<button type="submit">Send</button><output>{sent}</output></form>
}
// Devices that are signed in: each is held to throw it out; the second refuses.
export const Devices = () => {
  const [l, set] = useState(['Phone', 'Laptop', 'Tablet']), [note, setNote] = useState('')
  return <main className="p-4"><GlassPanel className="p-3 max-w-md">{l.map((x) => <div key={x} className="flex items-center justify-between py-1"><span>{x}</span><GlassHoldButton variant="soft" size="sm" duration={500} aria-label={`Hold to sign out ${x}`} pendingLabel="Signing out" errorLabel="Try again" onConfirm={async () => { await later(400); if (x === 'Laptop' && !note) throw new Error('x'); set((o) => o.filter((y) => y !== x)) }} onConfirmError={() => setNote('No line')}>Hold to sign out</GlassHoldButton></div>)}<p role="status">{note}</p></GlassPanel></main>
}
// A kiosk: a name and a code, one keyboard; the name is looked up with every letter.
export const Kiosk = () => {
  const [n, setN] = useState(''), [hit, setHit] = useState<string[]>([]), [code, setCode] = useState(''), [sent, setSent] = useState('')
  useEffect(() => { let on = true; if (!n) { setHit([]); return } later(150).then(() => on && setHit(['Anna', 'Anton', 'Bea'].filter((x) => x.toLowerCase().startsWith(n.toLowerCase())))); return () => { on = false } }, [n])
  return <form className="p-4 flex max-w-xl flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setSent(n + '/' + code) }}><GlassInput aria-label="Name" inputMode="none" value={n} onValueChange={(x: string) => setN(x)} /><ul>{hit.map((x) => <li key={x}><button type="button" onClick={() => setN(x)}>{x}</button></li>)}</ul><GlassInput aria-label="Code" inputMode="none" maxLength={4} value={code} onValueChange={(x: string) => setCode(x.toUpperCase())} /><GlassVirtualKeyboard className="w-full" /><output>{sent}</output></form>
}
// A board whose tiles can be put away, made wide and turned round.
export const Board = () => {
  const [t, set] = useState([{ id: 'a', x: 2 }, { id: 'b', x: 1 }, { id: 'c', x: 1 }, { id: 'd', x: 2 }, { id: 'e', x: 1 }] as { id: string; x: 1 | 2 }[])
  return <main className="p-4"><GlassSoftButton onClick={() => set((o) => [...o].reverse())}>Turn round</GlassSoftButton><GlassBentoGrid className="mt-3" rowHeight={120}>{t.map(({ id, x }) => <GlassBentoTile key={id} data-t={id} across={x} title={`Tile ${id}`}><div className="flex gap-1"><GlassSoftButton size="sm" onClick={() => set((o) => o.filter((y) => y.id !== id))}>Away</GlassSoftButton><GlassSoftButton size="sm" onClick={() => set((o) => o.map((y) => (y.id === id ? { ...y, x: y.x === 1 ? 2 : 1 } : y)))}>Size</GlassSoftButton></div></GlassBentoTile>)}</GlassBentoGrid></main>
}
export const Dummy = () => <GlassDialog><GlassDialogTrigger>x</GlassDialogTrigger></GlassDialog>
