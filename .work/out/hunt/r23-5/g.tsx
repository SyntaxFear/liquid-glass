import { useEffect, useRef, useState } from 'react'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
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
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const w = (typeof window === 'undefined' ? {} : window) as any
const later = (ms: number) => new Promise((done) => setTimeout(done, ms))
type Row = { id: number; name: string }
const rows = (n: number, from = 0): Row[] => Array.from({ length: n }, (_, i) => ({ id: from + i, name: `Row ${from + i}` }))
const long = 'Rechtsschutzversicherungsgesellschaftenverband der Donaudampfschifffahrt'
const LINES = Array.from({ length: 30 }, (_, i) => ({ time: i * 2, text: i % 7 === 3 ? '' : i === 10 ? long : `Line ${i} of the song`, translation: i % 5 ? undefined : 'eine Zeile' }))
const HOURS = Array.from({ length: 24 }, (_, i) => ({ time: `2026-10-16T${String(i).padStart(2, '0')}:00`, temperature: i - 5, condition: (['rain', 'clear', 'storm'] as const)[i % 3], rain: i % 3 ? undefined : 0.4 }))
const DAYS = Array.from({ length: 7 }, (_, i) => ({ date: `2026-10-${17 + i}`, condition: (['rain', 'clear', 'storm'] as const)[i % 3], high: 12 + i, low: i - 3 }))

/** Each as a developer puts it in a part of the page. */
const PARTS: Record<string, () => React.ReactNode> = {
  masked: () => <GlassField name="p"><GlassFieldLabel>{long}</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase defaultValue="AB12" className="w-full" /></GlassField>,
  language: () => <GlassLanguageSwitcher languages={['en', 'es-419', 'zh-Hant', 'pt-BR']} defaultValue="es-419" />,
  gradient: () => <GlassGradientPicker aria-label="Cover" />,
  gradpanel: () => <GlassGradientPanel aria-label="Cover" />,
  clock: () => <GlassAnalogClock seconds label={long} />,
  storage: () => <GlassStorageMeter label={long} max={128e9} data={[{ label: long, value: 41e9 }, { label: 'Apps', value: 22e9 }]} />,
  treemap: () => <GlassTreemap aria-label="Disk" height={220} data={[{ label: long, value: 40 }, { label: 'B', value: 12 }, { label: 'C', value: 12 }]} />,
  poll: () => <GlassPoll question={long} defaultValue="a" options={[{ value: 'a', label: long, votes: 1234567 }, { value: 'b', label: 'B', votes: 0 }]} note="Noch zwei Tage" />,
  workspace: () => <GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: long, detail: long }, { value: 'b', name: 'B' }]} />,
  download: () => <GlassDownloadButton label="Herunterladen der Unterlagen" onDownload={() => later(300) as Promise<void>} />,
  masonry: () => <GlassMasonryGrid>{rows(7).map((r) => <GlassPanel key={r.id} className="p-3" style={{ minHeight: 50 + (r.id % 3) * 40 }}>{r.name}</GlassPanel>)}</GlassMasonryGrid>,
  weather: () => <GlassWeatherCard place={long} temperature={-12} condition="partly-cloudy" high={3} low={-20} hours={HOURS} days={DAYS} />,
  list: () => <GlassVirtualList aria-label="L" items={rows(300)} itemKey={(r) => r.id} className="h-60">{(r) => <GlassItem title={r.id === 2 ? long : r.name} />}</GlassVirtualList>,
  lyrics: () => <GlassLyrics lines={LINES} value={20} />,
  scanner: () => <GlassBarcodeScanner />,
}
const one = (name: string) => function One() { return <div data-one="">{PARTS[name]()}</div> }
export const Pmasked = one('masked'), Planguage = one('language'), Pgradient = one('gradient'), Pgradpanel = one('gradpanel'), Pclock = one('clock'), Pstorage = one('storage'), Ptreemap = one('treemap'), Ppoll = one('poll'), Pworkspace = one('workspace'), Pdownload = one('download'), Pmasonry = one('masonry'), Pweather = one('weather'), Plist = one('list'), Plyrics = one('lyrics'), Pscanner = one('scanner')

/** All of them in a tab that is shut, then open; in a box that changes its width. */
export const Hidden = () => { const [on, set] = useState(false); const [wide, setWide] = useState(520); w.show = set; w.wide = setWide; return <div style={{ display: on ? 'block' : 'none', width: wide }}><div className="flex flex-col gap-4">{Object.keys(PARTS).map((k) => <div key={k} data-part={k}>{PARTS[k]()}</div>)}</div></div> }

export const TabIn = () => <div><input aria-label="before" /><GlassVirtualList aria-label="L" items={rows(3000)} itemKey={(r) => r.id} className="h-80 w-72">{(r) => <GlassItem title={r.name} onClick={() => {}} />}</GlassVirtualList><input aria-label="after" /></div>
export const Refill = () => { const [items, set] = useState(() => rows(500)); w.fill = (n: number, f = 0) => set(rows(n, f)); return <GlassVirtualList aria-label="L" items={items} itemKey={(r) => r.id} className="h-80 w-72">{(r) => <GlassItem title={r.name} onClick={() => {}} />}</GlassVirtualList> }
export const Choices = () => { const [v, set] = useState<string[]>([]); return <GlassPoll multiple question="When?" className="w-80" options={['Mo', 'Tu', 'We', 'Th'].map((x) => ({ value: x, label: x, votes: 3 }))} voters={5} value={v} onValueChange={async (x) => { (w.told ??= []).push(x.join()); await later(w.ms ?? 250); if (!w.no) set(x) }} /> }
export const ChoicesOwn = () => <GlassPoll multiple question="When?" className="w-80" options={['Mo', 'Tu', 'We', 'Th'].map((x) => ({ value: x, label: x, votes: 3 }))} onValueChange={(x) => { w.last = x }} />
const W = () => <GlassWeatherCard data-w="" place="Tbilisi" temperature={-12} condition="partly-cloudy" high={3} low={-20} hours={HOURS} days={DAYS} />
const Say = () => <p className="w-40 shrink-0" data-n="">Neighbour</p>
export const Rows = () => <div className="flex flex-col gap-4">
  <section data-row="flex, direct" className="flex gap-4"><W /><Say /></section>
  <section data-row="flex, wrapped" className="flex gap-4"><div><W /></div><Say /></section>
  <section data-row="flex, wrapped flex-1" className="flex gap-4"><div className="flex-1"><W /></div><Say /></section>
  <section data-row="grid, direct" className="grid grid-cols-[1fr_10rem] gap-4"><W /><Say /></section>
  <section data-row="grid, wrapped" className="grid grid-cols-[1fr_10rem] gap-4"><div><W /></div><Say /></section>
  <section data-row="grid-cols-2, wrapped" className="grid grid-cols-2 gap-4"><div><W /></div><Say /></section>
  <section data-row="grid sm:grid-cols, one column" className="grid gap-4"><div><W /></div></section>
  <section data-row="inline-block" className="inline-block"><W /></section>
</div>
/** Every one of them in a wrapper in a grid of one column, as on a phone. */
export const Wrapped = () => <div>{Object.keys(PARTS).map((k) => <div key={k} className="grid gap-4"><div data-part={k}>{PARTS[k]()}</div></div>)}</div>

export const Board = () => <main className="grid grid-cols-4 items-start gap-6">{[Pmasked, Planguage, Pgradient, Pclock, Pstorage, Ptreemap, Ppoll, Pworkspace, Pdownload, Pmasonry, Pweather, Plist, Plyrics, Pscanner].map((P, i) => <div key={i} className="min-w-0"><P /></div>)}</main>
export const Asks = () => <><div className="p-6">Page <button>one</button></div><GlassCookieConsent categories={[{ id: 'n', label: 'Unbedingt notwendig', required: true, description: 'Warenkorb' }, { id: 's', label: 'Datenverarbeitungsstatistik', description: 'Welche Seiten gelesen werden.' }]} labels={{ accept: 'Alle Cookies akzeptieren', reject: 'Nur notwendige zulassen' }} /></>
