'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDialog, GlassDialogContent, GlassDialogFooter, GlassDialogClose, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetFooter, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWeatherCard, type GlassWeatherHour } from '@/components/liquid-glass/glass-weather-card'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const VOICE = <Icon d="M12 3v10M8 7v4a4 4 0 0 0 8 0V7M12 17v4" />, KEY = <Icon d="M3 12h3M9 12h8M20 12h1" />, DIGI = <Icon d="M4 16V8h4v8h4V8h4v8h4" />, LIST = <Icon d="M4 6h16M4 12h16M4 18h16" />, CARD = <Icon d="M3 6h18v12H3zM3 10h18" />, MAST = <Icon d="M12 21V9M7 4a7 7 0 0 0 0 9M17 4a7 7 0 0 1 0 9" />
type Qso = { id: number; call: string; mode: string; band: string; length: number; at: string; report: { sent: string; got: string }; note?: string; operator: { name: string; grid: string; gear: string[] } }
/** A radio amateur's log: contacts, the cards one sends for them, the mast on the hill. */
const LOG: Qso[] = [
  { id: 1, call: 'OH2BH', mode: 'Morse', band: '20 m', length: 4 * 60000, at: '2026-12-30T18:22', report: { sent: '599', got: '579' }, operator: { name: 'Martti', grid: 'KP20', gear: ['Beam, 4 el', 'Amplifier'] } },
  { id: 2, call: 'JA1NUT', mode: 'Voice', band: '15 m', length: 12 * 60000, at: '2026-12-30T07:05', report: { sent: '57', got: '55' }, note: 'Cherry trees are in bud, he says.', operator: { name: 'Shin', grid: 'PM95', gear: ['Dipole'] } },
  { id: 3, call: '4L5A', mode: 'Digital', band: '40 m', length: 90000, at: '2026-12-29T22:40', report: { sent: '-08', got: '-12' }, operator: { name: 'Sandro', grid: 'LN21', gear: [] } },
]
const FONTS = [{ family: 'Georgia', category: 'Serif' }, { family: 'Times New Roman', category: 'Serif' }, { family: 'Courier New', category: 'Monospace' }, { family: 'Arial', category: 'Sans serif' }, { family: 'Lobster', category: 'Hand' }, { family: 'Broken Font', category: 'Hand' }, ...Array.from({ length: 60 }, (_, i) => ({ family: `Foundry ${i + 1}`, category: 'Others' }))]
const hoursOf = (n: number): GlassWeatherHour[] => Array.from({ length: n }, (_, i) => ({ time: `2027-01-01T${String((15 + i) % 24).padStart(2, '0')}:00`, temperature: 2 - i, condition: i > 3 ? 'snow' : 'wind', night: i > 2, rain: i * 0.1 }))
let saves = 0
export const App = () => {
  const [tab, setTab] = useState<'log' | 'card' | 'mast'>('log')
  const [qsos, setQsos] = useState(LOG)
  const [form, setForm] = useState<string | null>(null)
  const [length, setLength] = useState<number | null>(null)
  const [band, setBand] = useState<string | null>('20 m')
  const [raw, setRaw] = useState<number | null>(null)
  const [font, setFont] = useState<string | null>('Georgia')
  const [words, setWords] = useState('Thank you for the contact. 73!')
  const [flipped, setFlipped] = useState(false)
  const [order, setOrder] = useState([{ id: 'cards', title: 'Cards, 100', description: 'Georgia', price: 24.5, quantity: 1, max: 20 }])
  const [result, setResult] = useState<null | 'pending' | 'error' | 'done' | 'warning'>(null)
  const [weather, setWeather] = useState<any>(null)
  const [spots, setSpots] = useState<GlassActivityEntry[]>([{ id: 's1', people: [{ name: 'K1TTT' }], action: <>heard <b>OH2BH</b> on 14.025</>, time: Date.now() - 200000, group: 'oh' }])
  const [app, setApp] = useState('log')
  const at = qsos.find((q) => q.id === raw)
  const top = qsos[0]
  W.spot = (n: number, group?: string) => setSpots((s) => [...Array.from({ length: n }, (_, i) => ({ id: 'x' + Math.random(), people: [{ name: 'DX' + i + (s.length) }], action: 'heard OH2BH on 14.025', time: Date.now(), group })), ...s])
  useEffect(() => { if (tab !== 'mast' || weather) return; const t = setTimeout(() => setWeather({ temperature: 2, condition: 'wind', high: 4, low: -6, hours: hoursOf(14), days: [{ date: '2027-01-02', condition: 'snow', high: -1, low: -9, rain: 0.8 }, { date: '2027-01-03', condition: 'clear', high: 1, low: -12 }, { date: '2027-01-04', condition: 'partly-cloudy', high: 6, low: null }] }), 800); return () => clearTimeout(t) }, [tab, weather])
  const load = async (f: string) => { log('font ' + f); await wait(100); if (f === 'Broken Font') throw new Error('404') }
  const head = (title: string, line: string, more?: any) => <GlassPageHeader title={title} description={line} actions={<>{more}<GlassAppSwitcher variant="plain" align="end" value={app} onValueChange={(v) => { log('app ' + v); setApp(v) }} apps={[{ value: 'log', label: 'Log', color: '#0f766e' }, { value: 'sats', label: 'Satellites', color: '#4338ca', href: '#sats' }, { value: 'net', label: 'Propagation', color: '#b45309' }]} /></>} />
  return <div className="min-h-dvh"><main className="mx-auto max-w-3xl px-4 pt-4 pb-36">
    <GlassTabBar aria-label="Parts" value={tab} onValueChange={setTab} items={[{ value: 'log', label: 'Log', icon: LIST }, { value: 'card', label: 'Card', icon: CARD }, { value: 'mast', label: 'Mast', icon: MAST }]} className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2">
      <GlassTabBarPanel value="log">{head('Log', `${qsos.length} contacts`)}
        <GlassItemGroup aria-label="Contacts">{qsos.map((q) => <GlassItem key={q.id} title={q.call} description={`${q.mode}, ${q.band}, ${q.length / 60000} min`} onClick={() => setRaw(q.id)} />)}</GlassItemGroup>
        <h2 className="mt-8 mb-6 text-xl font-semibold">Heard just now</h2><GlassActivityFeed aria-label="Heard" hold size="sm" items={spots} />
        <GlassRadialMenu className="fixed end-5 bottom-28 z-20" label="New contact" items={[{ label: 'Voice', icon: VOICE, onSelect: () => { log('voice'); setForm('Voice') } }, { label: 'Morse', icon: KEY, onSelect: () => { log('morse'); setForm('Morse') } }, { label: 'Digital', icon: DIGI, onSelect: () => { log('digital'); setForm('Digital') } }, { label: 'Satellite', icon: MAST, disabled: true }]} />
      </GlassTabBarPanel>
      <GlassTabBarPanel value="card">{head('Card', `For ${top.call}`, <GlassShareSheet><GlassShareSheetTrigger asChild><GlassSoftButton size="lg">Send</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title={`Card for ${top.call}`} url="https://cards.example/42" preview={<span className="grid size-12 place-items-center rounded-xl bg-teal-700 text-white">{CARD}</span>}><GlassShareSheetRow label="Places"><GlassShareSheetTarget label="Bureau" icon={MAST} color="#0f766e" onSelect={() => log('bureau')} /><GlassShareSheetTarget label="Mail" icon={CARD} color="#0a6cff" href="mailto:x@example.com" onSelect={(e: any) => { e.preventDefault(); log('mail') }} /><GlassShareSheetTarget label="Nobody" icon={KEY} disabled /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Have it printed" description="A hundred at a time" onSelect={async () => { await wait(300); setOrder((o) => (o.length ? o.map((x) => ({ ...x, quantity: x.quantity + 1 })) : [{ id: 'cards', title: 'Cards, 100', description: font ?? '', price: 24.5, quantity: 1, max: 20 }])); document.getElementById('order')?.scrollIntoView() }} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>)}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2"><GlassFlipCard aria-label="The card" flipped={flipped} onFlippedChange={(f) => { log('flip ' + f); setFlipped(f) }} className="h-60 p-5" front={<div className="grid h-full place-items-center text-5xl" style={{ fontFamily: font ?? undefined }} data-call="">{top.call}</div>} back={<div className="space-y-2"><p className="pe-8" style={{ fontFamily: font ?? undefined }}>{words}</p><p className="text-sm">{top.band}, {top.at.replace('T', ' ')}</p><GlassSoftButton onClick={() => setRaw(top.id)}>The record</GlassSoftButton></div>} />
          <div className="min-w-0 space-y-4"><GlassField><GlassFieldLabel>Letters</GlassFieldLabel><GlassFontPicker fonts={FONTS} loadFont={load} suggested={['Georgia']} value={font} onValueChange={(f) => { log('pick ' + f); setFont(f); if (flipped) setFlipped(false) }} className="w-full" /></GlassField><GlassField><GlassFieldLabel>Words</GlassFieldLabel><GlassTextarea value={words} onChange={(e: any) => setWords(e.target.value)} onFocus={() => setFlipped(true)} className="w-full" /></GlassField></div></div>
        <div id="order" className="mt-8"><GlassShoppingCart title="To be printed" className="max-w-lg" items={order} onQuantityChange={(id, q) => setOrder((o) => o.map((x) => ({ ...x, quantity: q })))} onRemove={async () => { await wait(300); setOrder([]) }} adjustments={[{ label: 'Post', amount: null }]} onCheckout={() => setResult('pending')} /></div>
      </GlassTabBarPanel>
      <GlassTabBarPanel value="mast">{head('Mast', 'On the hill behind the house')}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2"><GlassWeatherCard place="Mtatsminda" temperature={weather?.temperature ?? null} condition={weather?.condition ?? 'cloudy'} high={weather?.high} low={weather?.low} hours={weather?.hours} days={weather?.days} note={weather ? 'Asked at 15:00' : 'Asking the station'} className="w-full" />
          <div className="space-y-3"><GlassButton onClick={() => setWeather((w: any) => w && { ...w, temperature: w.temperature - 11, condition: 'storm', hours: hoursOf(2), days: [] })}>Ask again</GlassButton><GlassCardStack loop aria-label="Before you climb" className="h-40">{['Rope', 'Wind under 30 km/h', 'Radio off'].map((t) => <p key={t} className="text-lg font-semibold">{t}</p>)}</GlassCardStack></div></div>
      </GlassTabBarPanel>
    </GlassTabBar></main>
    <GlassDialog open={!!form} onOpenChange={(o) => { if (!o) setForm(null) }}><GlassDialogContent><GlassDialogTitle>{form} contact</GlassDialogTitle>
      <GlassForm className="space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(400); if (saves++ === 0) return { call: 'Nobody has that call.' }; setQsos((q) => [{ id: Date.now(), call: v.call, mode: form!, band: band!, length: length!, at: '2027-01-01T15:00', report: { sent: '599', got: '599' }, operator: { name: '?', grid: '?', gear: [] } }, ...q]); setForm(null); setLength(null); toast.success('Logged ' + v.call) }}>
        <GlassField name="call"><GlassFieldLabel>Call</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Whom did you hear?</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <GlassField name="band"><GlassFieldLabel>Band</GlassFieldLabel><GlassSelect label="Band" value={band} onValueChange={setBand} options={['40 m', '20 m', '15 m'].map((v) => ({ value: v, label: v }))} /></GlassField>
        <GlassField name="length"><GlassFieldLabel>How long</GlassFieldLabel><GlassDurationPicker units={['minutes', 'seconds']} step={15} min={15000} required value={length} onValueChange={(v) => { log('len ' + v); setLength(v) }} /><GlassFieldError match="valueMissing">Turn the wheels.</GlassFieldError></GlassField>
        <div className="flex items-center gap-3"><GlassFormMessage /><GlassFormSubmit className="ms-auto">Log it</GlassFormSubmit></div></GlassForm></GlassDialogContent></GlassDialog>
    <GlassSheet side="right" open={!!at} onOpenChange={(o) => !o && setRaw(null)}><GlassSheetContent><GlassSheetTitle>{at?.call ?? ' '}</GlassSheetTitle><GlassSheetBody className="space-y-4">{at && <><GlassJsonViewer data={at} title={`${at.call}.json`} search="Search" variant="bare" /><GlassSoftButton onClick={() => setQsos((q) => q.map((x) => (x.id === at.id ? { ...x, note: 'Card came', operator: { ...x.operator, gear: [...x.operator.gear, 'New mast'] } } : x)))}>Card came</GlassSoftButton></>}</GlassSheetBody><GlassSheetFooter><GlassSheetClose>Close</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!result} onOpenChange={(o) => !o && setResult(null)}><GlassDialogContent><GlassDialogTitle className="sr-only">The printer</GlassDialogTitle><Result kind={result} set={setResult} done={() => { setResult(null); setOrder([]) }} /></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
const Result = ({ kind, set, done }: any) => {
  const [n, setN] = useState(0)
  useEffect(() => { if (kind !== 'pending') return; const t = setTimeout(() => set(n ? 'done' : 'error'), 700); return () => clearTimeout(t) }, [kind, n])
  return <GlassResultPage size="md" kind={kind ?? 'pending'} title={kind === 'error' ? 'The printer is out of ink' : kind === 'done' ? 'They are drying' : 'Asking the printer'} actions={kind === 'error' ? <><GlassResultPageAction onClick={() => { setN(1); set('pending') }}>Ask again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => set(null)}>Leave it</GlassResultPageAction></> : kind === 'done' ? <GlassResultPageAction onClick={done}>Good</GlassResultPageAction> : undefined}>{kind === 'pending' ? undefined : 'They write to you tomorrow.'}</GlassResultPage>
}
