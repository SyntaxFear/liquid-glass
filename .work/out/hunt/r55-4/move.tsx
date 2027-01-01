// A firm that moves houses: the rooms one photographed, from where to where, a crew and its day, what it costs in which money, and the news of it.
import { useEffect, useRef, useState } from 'react'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassCandlestickChart, type GlassCandle } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { createDialogController } from '@/components/liquid-glass/glass-dialog'
import { GlassQuickLook, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const room = (name: string, colour: string, w: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${(w * 2) / 3}" viewBox="0 0 300 200"><path fill="${colour}" d="M0 0h300v200H0z"/><path fill="#0003" d="M0 140h300v60H0z"/><text x="20" y="60" font-size="30" fill="#fff">${name}</text><text x="20" y="180" font-size="7" fill="#fff">width ${w}</text></svg>`)}`
const ROOMS = [['Kitchen', '#a3562a'], ['Study', '#2a5fa3'], ['Attic', '#3a7d44']] as const
const SAVED: Record<string, GlassAddress> = { mum: { country: 'DE', line1: 'Lindenweg 8', line2: '', city: 'Kassel', region: '', postalCode: '34117' }, work: { country: 'CA', line1: '85 Harbour Street', line2: 'Unit 4', city: 'Halifax', region: 'NS', postalCode: 'B3J 1S9' } }
const CA = [{ value: 'NS', label: 'Nova Scotia' }, { value: 'ON', label: 'Ontario' }, { value: 'QC', label: 'Quebec' }]
const CREWS: Record<string, string[]> = { ana: ['2027-01-11T08:00', '2027-01-11T13:00', '2027-01-14T08:00'], bo: ['2027-01-14T08:00', '2027-01-15T10:00'], cy: [] }
const EMPTY: GlassAddress = { country: null, line1: '', line2: '', city: '', region: '', postalCode: '' }
const look = createDialogController()
const NEWS: GlassNotification[] = Array.from({ length: 7 }, (_, i) => ({ id: 'm' + i, group: i % 2 ? 'Crew' : 'Papers', title: `Message ${i}`, time: Date.now() - i * 36e5, read: i > 2 }))
export function App() {
  const [tab, setTab] = useState<'rooms' | 'where' | 'day' | 'cost' | 'news'>('rooms')
  const [pic, setPic] = useState(0), [hate, setHate] = useState<string[]>([])
  const [old, setOld] = useState<Partial<GlassAddress>>({ country: 'DE' }), [next, setNext] = useState<Partial<GlassAddress>>(EMPTY), [same, setSame] = useState(false), [saved, setSaved] = useState<string | null>(null)
  const [crew, setCrew] = useState<string | null>('ana'), [slot, setSlot] = useState<string | null>(null), [month, setMonth] = useState<string | null>(null)
  const [money, setMoney] = useState<string | null>('EUR'), [lang, setLang] = useState<string | null>('en')
  const [ticks, setTicks] = useState<(GlassCandle & { t: string })[]>(() => Array.from({ length: 12 }, (_, i) => ({ t: new Date(Date.UTC(2027, 0, 1, 9, i)).toISOString(), open: 100 + i, close: 101 + i, high: 102 + i, low: 99 + i })))
  const [live, setLive] = useState(false), [news, setNews] = useState<readonly GlassNotification[]>(NEWS), [err, setErr] = useState<string | null>(null), [busy, setBusy] = useState<string | null>(null), [me, setMe] = useState(false)
  const n = useRef(0)
  useEffect(() => { if (!live) return; const t = setInterval(() => { n.current++; setTicks((r) => { const l = r[r.length - 1]; const c = (l.close ?? 0) + (n.current % 3) - 1; return n.current % 4 ? [...r.slice(0, -1), { ...l, close: c, high: Math.max(l.high ?? 0, c), low: Math.min(l.low ?? 0, c) }] : [...r, { t: new Date(Date.parse(l.t!) + 6e4).toISOString(), open: c, close: c + 1, high: c + 2, low: c - 1 }] }) }, 300); return () => clearInterval(t) }, [live])
  useEffect(() => { if (tab !== 'news') return; const t = setTimeout(() => setNews((x) => [{ id: 'late', group: 'Crew', title: 'The van is here', time: Date.now() }, ...x]), 1500); return () => clearTimeout(t) }, [tab])
  const files: GlassQuickLookFile[] = ROOMS.map(([r, c]) => ({ name: `${r}.svg`, src: room(r, c, 1800), size: 9000 }))
  const words = [['sofa', 9], ['piano', 8], ['forty boxes of books', 7], ['plants', 5], ['cat', 4], ['bicycle', 3]].filter(([w]) => !hate.includes(w as string)).map(([label, value]) => ({ label: label as string, value: value as number }))
  const other = (v: Partial<GlassAddress> | null) => { setNext(v ?? EMPTY) }
  return (
    <div className="min-h-dvh pb-32 text-neutral-900 dark:text-white"><GlassScrollProgress className="fixed" />
      <main className="mx-auto max-w-2xl px-4 pt-6">
        {tab === 'rooms' && <div className="flex flex-col gap-4"><h1 className="text-2xl font-semibold">Rooms</h1><GlassMagnifier className="aspect-[3/2]" detail={room(...ROOMS[pic], 1800)}><img src={room(...ROOMS[pic], 600)} alt={ROOMS[pic][0]} /></GlassMagnifier><div className="flex gap-2">{ROOMS.map(([r], i) => <GlassSoftButton key={r} aria-pressed={i === pic} onClick={() => setPic(i)}>{r}</GlassSoftButton>)}<GlassSoftButton onClick={() => look.open()}>Look at all</GlassSoftButton></div>
          <GlassPanel className="p-4"><h2 className="font-semibold">What is heavy</h2><GlassWordCloud aria-label="What is heavy" height={180} data={words} /></GlassPanel><div className="flex flex-wrap gap-2">{words.map((w) => <GlassSoftButton key={w.label} size="sm" onClick={() => setHate((h) => [...h, w.label])}>Not the {w.label}</GlassSoftButton>)}</div>
          <GlassQuickLook files={files} index={pic} onIndexChange={setPic} controller={look} /></div>}
        {tab === 'where' && <GlassForm key="w" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(400); toast.success('Saved') }}><h1 className="text-2xl font-semibold">Where</h1>
          <GlassAddressInput legend="From" name="from" required value={old} onValueChange={(a) => { setOld(a); if (same) setNext(a) }} />
          <GlassField><GlassFieldLabel>One you know</GlassFieldLabel><GlassSelect label="One you know" placeholder="Choose" value={saved} onValueChange={(v: any) => { setSaved(v); setSame(false); setNext(SAVED[v]) }} options={[{ value: 'mum', label: 'Mum' }, { value: 'work', label: 'Work' }]} /></GlassField>
          <Checkbox label="The same as from" checked={same} onChange={(c: boolean) => { setSame(c); setNext(c ? { ...EMPTY, ...old } : EMPTY); setSaved(null) }} />
          <GlassAddressInput legend="To" name="to" required disabled={same} value={next} onValueChange={other} regions={{ CA }} />
          <div className="flex gap-3"><GlassFormMessage /><GlassFormSubmit className="ms-auto">Save</GlassFormSubmit></div></GlassForm>}
        {tab === 'day' && <GlassForm key="d" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(400); toast.success('The day is set') }}><h1 className="text-2xl font-semibold">Day</h1>
          <GlassSelect label="Crew" value={crew} onValueChange={(c: any) => { say('crew ' + c); setCrew(c) }} options={[{ value: 'ana', label: 'Ana' }, { value: 'bo', label: 'Bo' }, { value: 'cy', label: 'Cy' }]} />
          <GlassField name="day"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots required today="2027-01-04" slots={CREWS[crew ?? 'ana']} value={slot} onValueChange={setSlot} className="w-full" /><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
          <GlassField name="until"><GlassFieldLabel>Rent the old flat until</GlassFieldLabel><GlassMonthPicker required today="2027-01-04" min={slot?.slice(0, 7) ?? '2027-01'} value={month} onValueChange={setMonth} /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
          <GlassField name="tz"><GlassFieldLabel>The new clock</GlassFieldLabel><GlassTimeZonePicker defaultValue="Asia/Calcutta" zones={['Europe/Berlin', 'Asia/Kolkata', 'America/Halifax']} suggested={[]} className="w-full" /></GlassField>
          <div className="flex gap-3"><GlassFormMessage /><GlassSoftButton type="reset">Start again</GlassSoftButton><GlassFormSubmit className="ms-auto">Book</GlassFormSubmit></div></GlassForm>}
        {tab === 'cost' && <div className="flex flex-col gap-4"><h1 className="text-2xl font-semibold">Cost</h1><div className="flex flex-wrap gap-3"><GlassSelect label="Money" value={money} onValueChange={(m: any) => setMoney(m)} options={['EUR', 'JPY', 'CHF'].map((m) => ({ value: m, label: m }))} /><GlassSelect label="Language" value={lang} onValueChange={(m: any) => setLang(m)} options={['en', 'de', 'ja'].map((m) => ({ value: m, label: m }))} /><GlassButton onClick={() => setLive((l) => !l)}>{live ? 'Stop' : 'Live'}</GlassButton></div>
          <GlassPricingTable currency={money!} locale={lang!} plans={[{ value: 'van', title: 'A van', price: 129.5, unit: 'a day', features: ['You carry'] }, { value: 'crew', title: 'A crew', price: 12900, originalPrice: 14900, unit: 'all in', highlighted: true, badge: 'Most', features: ['We carry', 'Boxes'] }]} onChoose={async (p) => { say('choose ' + p); await wait(500); if (p === 'van') return false }} />
          <GlassCandlestickChart aria-label="Diesel" data={ticks} x="t" locale={lang!} format={{ style: 'currency', currency: money! }} onActiveChange={(i) => say('at ' + i)} />
          <GlassPanel className="p-4"><GlassSankeyChart aria-label="Where the money goes" locale={lang!} format={{ style: 'currency', currency: money!, maximumFractionDigits: 0 }} data={[{ from: 'You', to: 'Firm', value: 12900 }, { from: 'Firm', to: 'Wages', value: 8000 }, { from: 'Firm', to: 'Diesel', value: 900 + (ticks[ticks.length - 1].close ?? 0) * 10 }, { from: 'Firm', to: 'Boxes', value: 700 }]} /></GlassPanel></div>}
        {tab === 'news' && <div className="flex flex-col gap-4"><h1 className="text-2xl font-semibold">News</h1>{me ? <GlassNotificationCenter className="w-full" maxVisible={2} items={news} onItemsChange={(x) => { say('left ' + x.length); setNews(x); if (x.length < news.length) setTimeout(() => { setNews(news); toast.error('Could not clear') }, 900) }} /> : <GlassPanel className="p-4"><GlassSignInButtons layout="row" pending={busy} error={err} onSignIn={(w) => { setErr(null); setBusy(w); setTimeout(() => { setBusy(null); if (w === 'code') setErr('The code was wrong.'); else setMe(true) }, 800) }}><GlassSignInButton value="code">With a code</GlassSignInButton><GlassSignInButton value="key">With a key</GlassSignInButton></GlassSignInButtons></GlassPanel>}</div>}
      </main>
      <GlassTabBar aria-label="Sections" value={tab} onValueChange={(t: any) => { setTab(t); scrollTo(0, 0) }} items={(['rooms', 'where', 'day', 'cost', 'news'] as const).map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1), icon: <svg viewBox="0 0 24 24" width="22" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg> }))} className="fixed bottom-6 left-1/2 -translate-x-1/2" /><GlassToaster />
    </div>
  )
}
