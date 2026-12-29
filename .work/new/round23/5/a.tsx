import { useEffect, useRef, useState } from 'react'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassVirtualList, createVirtualListController } from '@/components/liquid-glass/glass-virtual-list'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const w = (typeof window === 'undefined' ? {} : window) as any
const later = (ms: number) => new Promise((done) => setTimeout(done, ms))
/** A parent that draws anew ten times a second. */
const useTick = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), 100); return () => clearInterval(t) }, []); return n }

// ── masked input
export const Masked = () => { useTick(); const [v, set] = useState(''); const [m, setM] = useState(''); w.v = v; return <div className="grid gap-4"><GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput id="one" mask={['@@-###', '@@-###-@@']} uppercase value={v} onValueChange={(x) => set(x)} className="w-full" data-x="1" /><GlassFieldError match="customError">Not whole</GlassFieldError></GlassField>
  <GlassMaskedInput aria-label="Address" mask="hh:hh:hh" tokens={{ h: /[0-9a-f]/i }} literals value={m} onValueChange={(x) => { setTimeout(() => setM(x), 120) }} /></div> }
export const MaskedData = () => <div className="grid gap-4">{[12345, '12345', '12-345', '', null, 0, 'ab', '１２３４５'].map((v, i) => <GlassMaskedInput key={i} aria-label={`f${i}`} mask="##-###" value={v as any} onValueChange={() => {}} />)}</div>
export const MaskedSwap = () => { const [us, set] = useState(true); return <div><button onClick={() => set(!us)}>swap</button><GlassMaskedInput aria-label="Post code" mask={us ? '#####' : '@@# #@@'} uppercase defaultValue="94103" onValueChange={(v, d) => { w.got = [v, d.text, d.complete] }} /></div> }

// ── language
export const Lang = () => { useTick(); const [l, set] = useState('en'); return <div><GlassLanguageSwitcher languages={[{ value: 'en' }, { value: 'de' }, { value: 'ka' }, { value: 'ja' }, { value: 'pt-BR' }]} value={l} onValueChange={(x) => { w.n = (w.n ?? 0) + 1; set(x) }} /></div> }
export const LangSlow = () => { const [l, set] = useState('en'); return <GlassLanguageSwitcher languages={['en', 'de', 'ka']} value={l} onValueChange={async (x) => { await later(900); document.documentElement.lang = x; set(x) }} /> }
export const LangOdd = () => <div className="grid gap-3">{[['en', 'en', 'de'], ['en_US', 'pt_BR'], ['xx', 'tlh', ''], Array.from('af am ar az be bg bn bs ca cs cy da de el en eo es et eu fa fi fil fo fr ga gd gl gu he hi hr hu hy id is it ja ka kk km kn ko ky lb lo lt lv mk ml mn mr ms mt my'.split(' '))].map((l, i) => <GlassLanguageSwitcher key={i} aria-label={`L${i}`} languages={l} />)}</div>

// ── workspace
const spaces = () => [{ value: 'a', name: 'Harbour' }, { value: 'b', name: 'Lantern', detail: '12 people' }, { value: 'c', name: 'Meadow' }]
export const Space = () => { const [v, set] = useState('a'); return <GlassWorkspaceSwitcher workspaces={spaces()} value={v} onValueChange={async (x) => { (w.calls ??= []).push(x); await later(1500); set(x) }} /> }
export const SpaceOwn = () => <GlassWorkspaceSwitcher workspaces={spaces()} onValueChange={async (x) => { (w.calls ??= []).push(x); await later(1500) }} />
export const SpaceTick = () => { useTick(); const [v, set] = useState('a'); return <GlassWorkspaceSwitcher workspaces={spaces()} value={v} onValueChange={(x) => set(x)} onAdd={() => {}} /> }
export const SpaceLate = () => { const [s, set] = useState<any[]>([]); useEffect(() => { setTimeout(() => set(spaces()), 500) }, []); return <GlassWorkspaceSwitcher workspaces={s} value={s.length ? 'b' : null} onValueChange={() => {}} /> }

// ── cookies
const cats = () => [{ id: 'necessary', label: 'Necessary', description: 'Your basket.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Pages read.' }, { id: 'maps', label: 'Maps' }]
export const Cookies = () => { useTick(); const { choice, ask, forget } = useCookieConsent(); w.choice = choice; return <div className="h-[1500px]"><button onClick={ask}>Footer cookies</button><button onClick={forget}>Forget</button>
  <GlassDialog><GlassDialogTrigger asChild><GlassButton>Settings</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><button onClick={ask}>Cookies in dialog</button><input aria-label="inner" /></GlassDialogContent></GlassDialog>
  <GlassSheet><GlassSheetTrigger asChild><GlassButton>Menu</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Menu</GlassSheetTitle><button onClick={ask}>Cookies in sheet</button></GlassSheetContent></GlassSheet>
  <GlassCookieConsent categories={cats()} policy={<a href="#p">Privacy</a>} onConsent={(c) => { (w.consents ??= []).push(c) }} /></div> }

// ── virtual list
type Row = { id: number; name: string }
const rows = (n: number, from = 0): Row[] => Array.from({ length: n }, (_, i) => ({ id: from + i, name: `Row ${from + i}` }))
export const ListTwice = () => { const [items] = useState(() => [...rows(40), ...rows(40, 38), ...rows(60, 76)]); return <GlassVirtualList aria-label="L" items={items} itemKey={(r) => r.id} className="h-80 w-72">{(r, i) => <GlassItem title={`${r.name} at ${i}`} onClick={() => {}} />}</GlassVirtualList> }
export const ListTick = () => { useTick(); const [list] = useState(createVirtualListController); w.list = list; return <GlassVirtualList aria-label="L" items={rows(3000)} itemKey={(r) => r.id} controller={list} className="h-80 w-72">{(r) => <GlassItem title={r.name} onClick={() => { w.pressed = r.id }} />}</GlassVirtualList> }
export const ListHide = () => { const [on, set] = useState(true); return <div><button onClick={() => set(!on)}>toggle</button><div style={{ display: on ? 'block' : 'none' }}><GlassVirtualList aria-label="L" items={rows(3000)} itemKey={(r) => r.id} className="h-80 w-72">{(r) => <GlassItem title={r.name} onClick={() => {}} />}</GlassVirtualList></div></div> }
export const ListFail = () => { const [items, set] = useState<Row[]>([]); const [err, setErr] = useState(false); return <div><p>{err ? 'failed' : ''}</p><GlassVirtualList aria-label="L" items={items} itemKey={(r) => r.id} className="h-80 w-72" onReachEnd={async () => { w.asked = (w.asked ?? 0) + 1; await later(200); if (w.asked === 1) { setErr(true); return } setErr(false); set((o) => [...o, ...rows(20, o.length)]) }}>{(r) => <GlassItem title={r.name} />}</GlassVirtualList></div> }
export const ListQuery = () => { const [q, setQ] = useState('a'); const [items, set] = useState(() => rows(8)); const [more, setMore] = useState(true); return <div><button onClick={() => { setQ('b'); set(rows(8, 100)); setMore(true) }}>other</button><GlassVirtualList aria-label="L" items={items} className="h-80 w-72" onReachEnd={more ? async () => { (w.asks ??= []).push(q); await later(200); set((o) => [...o, ...rows(8, o[o.length - 1].id + 1)]); setMore(items.length < 8 ) } : undefined}>{(r) => <GlassItem title={r.name} />}</GlassVirtualList></div> }

// ── lyrics
const lines = () => Array.from({ length: 40 }, (_, i) => ({ time: i * 2, text: i % 9 === 4 ? '' : `Line ${i} of the song` }))
export const Lyrics = () => { const [t, set] = useState(0); useEffect(() => { const s = performance.now(); let b = 0; w.seek = (x: number) => { b = x - (performance.now() - s) / 1000 }; const id = setInterval(() => set(b + (performance.now() - s) / 1000), 100); return () => clearInterval(id) }, []); return <GlassLyrics lines={lines()} value={t} onValueChange={(x) => w.seek(x)} className="w-80" /> }
export const LyricsHide = () => { const [on, set] = useState(false); const [t, setT] = useState(0); w.t = setT; return <div><button onClick={() => set(!on)}>toggle</button><div style={{ display: on ? 'block' : 'none' }}><GlassLyrics lines={lines()} value={t} onValueChange={setT} className="w-80" /></div></div> }
export const LyricsSong = () => { const [n, set] = useState(0); const [t, setT] = useState(60); w.t = setT; return <div><button onClick={() => { set(n + 1); setT(0) }}>next song</button><button onClick={() => { setT(0) }}>zero</button><GlassLyrics lines={lines().map((l) => ({ ...l, time: l.time + 3, text: l.text && `S${n} ${l.text}` }))} value={t} onValueChange={setT} className="w-80" /></div> }
