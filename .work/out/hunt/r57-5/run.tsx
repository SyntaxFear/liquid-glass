import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Building03Icon, FingerPrintIcon, Mail01Icon } from '@hugeicons/core-free-icons'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMap, type GlassMapHandle, type GlassMapPlace, type GlassMapShape } from '@/components/liquid-glass/glass-map'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
type Runner = { bib: string; name: string; km: '5' | '10'; status: 'valid' | 'used' | 'cancelled'; ms?: number }
const FIRST: Runner[] = [
  { bib: 'LR-0041', name: 'Maren Oduya', km: '5', status: 'valid' }, { bib: 'LR-0107', name: 'Tobias Lindqvist-Achterberg', km: '10', status: 'valid' },
  { bib: 'LR-0233', name: 'Ines Carvalho', km: '5', status: 'valid' }, { bib: 'LR-0300', name: 'Piotr', km: '10', status: 'valid' },
]
const LOOP = (r: number): [number, number][] => Array.from({ length: 49 }, (_, i) => [47.5 + r * Math.sin((i / 48) * 6.283), 9.2 + r * 1.5 * Math.cos((i / 48) * 6.283)])
const ROUTE = { '5': LOOP(0.008), '10': LOOP(0.018) }
const aid = (km: '5' | '10'): (GlassMapPlace & { id: string })[] => [
  { id: 'start', label: 'Start and finish', lat: ROUTE[km][0][0], lng: ROUTE[km][0][1], icon: 'A', color: '#168529', detail: 'Lanterns from 18:00' },
  { id: 'water1', label: 'Water, first', lat: ROUTE[km][16][0], lng: ROUTE[km][16][1], detail: 'Water and salt' }, { id: 'water2', label: 'Water, second', lat: ROUTE[km][32][0], lng: ROUTE[km][32][1], detail: 'Water, tea, soup' },
  ...(km === '10' ? [{ id: 'music', label: 'The brass band', lat: ROUTE[km][40][0], lng: ROUTE[km][40][1], color: '#8e4ec6', detail: 'Plays until the last one is home' }] : []),
]
function usePicture() { const [s, set] = useState<MediaStream>(); useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), x = c.getContext('2d')!; const m = c.captureStream(); const t = setInterval(() => { x.fillStyle = '#4c5a52'; x.fillRect(0, 0, 640, 480); x.fillStyle = '#fff'; x.fillRect(220, 140, 200, 200) }, 100); set(m); return () => clearInterval(t) }, []); return s }

/** A lantern run for a good cause: the desk of its volunteers. */
export function App() {
  const [me, setMe] = useState<string | null>(null), [last, setLast] = useState<string | null>(null), [at, setAt] = useState<'numbers' | 'course' | 'finish'>('numbers')
  const [runners, setRunners] = useState<Runner[] | null>(null), [open, setOpen] = useState<string | null>(null), [give, setGive] = useState(false), [ask, setAsk] = useState(false)
  const [km, setKm] = useState<'5' | '10'>('5'), [place, setPlace] = useState<string | null>(null), [step, setStep] = useState(0)
  const [going, setGoing] = useState(false), [laps, setLaps] = useState<number[]>([]), [scan, setScan] = useState(false), [gate, setGate] = useState(false), [swKey, setSwKey] = useState(0); const since = useRef(0), base = useRef(0)
  const [news, setNews] = useToastNotifications({ from: (t: any) => ({ group: (t.data as string) ?? 'Desk' }) }); const map = useRef<GlassMapHandle>(null); const stream = usePicture(); const shown = useRef<string | null>(null)
  const reader = useMemo<GlassBarcodeDetector>(() => ({ detect: async () => (shown.current ? [{ rawValue: shown.current, format: 'qr_code', boundingBox: { x: 240, y: 160, width: 160, height: 160 } }] : []) }), [])
  useEffect(() => { (window as any).show = (v: string | null) => { shown.current = v } }, [])
  useEffect(() => { if (me) { const t = setTimeout(() => setRunners(FIRST), 800); return () => clearTimeout(t) } }, [me])
  useEffect(() => { if (!going) return; const t = setInterval(() => setStep((s) => s + 1), 1000); return () => clearInterval(t) }, [going])
  const signIn = async (way: string) => { log('sign', way); await wait(700); if (way === 'passkey') throw new Error('none'); if (way === 'email') { setLast(way); setMe('Aud') } }
  const now = () => base.current + (going ? Date.now() - since.current : 0)
  const change = (bib: string, by: Partial<Runner>) => setRunners((all) => all!.map((r) => (r.bib === bib ? { ...r, ...by } : r)))
  const home = (bib: string) => { const r = runners?.find((x) => x.bib === bib); log('home', bib, r?.status)
    if (!r) return void toast.error('Nobody has that number', { description: bib, data: 'Finish' }); if (r.status === 'used') return void toast.warning(`${r.name} is home already`, { data: 'Finish' })
    const ms = now(); change(bib, { status: 'used', ms }); setLaps((l) => [...l, ms - l.reduce((a, b) => a + b, 0)]); toast.success(`${r.name} is home`, { data: 'Finish', action: { label: 'Undo', onAction: () => { change(bib, { status: r.status, ms: undefined }); setLaps((l) => l.slice(0, -1)) } } }) }
  const one = runners?.find((r) => r.bib === open)
  const places = useMemo(() => { const p = aid(km); if (going || step) { const at = ROUTE[km][(step * 2) % 49]; p.push({ id: 'broom', label: 'The last walker', lat: at[0], lng: at[1], color: '#b84a00', detail: `Passed ${step * 200} m` }) } return p }, [km, step, going])
  const shapes = useMemo<GlassMapShape[]>(() => [{ points: ROUTE[km], label: `The ${km} km way`, color: km === '5' ? '#0088ff' : '#8e4ec6' }], [km])
  const link = (to: typeof at, w: string) => <GlassNavbarLink href={`#${to}`} current={at === to} onClick={(e: any) => { e.preventDefault(); setAt(to); scrollTo(0, 0) }}>{w}</GlassNavbarLink>
  const clock = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`
  if (!me) return <div className="min-h-dvh bg-[#1f3a4d] p-4 text-white"><GlassToaster /><main id="main" className="grid min-h-[80dvh] place-items-center"><GlassPanel className="w-full max-w-sm p-6"><h1 className="mb-4 text-center text-[22px] font-semibold">The lantern run</h1>
    <GlassSignInButtons onSignIn={signIn} last={last} errorLabel="This phone has no passkey for us."><GlassSignInButton value="email" icon={<HugeiconsIcon icon={Mail01Icon} />}>Continue with email</GlassSignInButton><GlassSignInButton value="passkey" icon={<HugeiconsIcon icon={FingerPrintIcon} />}>Continue with a passkey</GlassSignInButton><GlassSignInButton value="club" asChild icon={<HugeiconsIcon icon={Building03Icon} />}><a href="#club">Continue with your club</a></GlassSignInButton></GlassSignInButtons></GlassPanel></main><p data-s="">{JSON.stringify({ me, last })}</p></div>
  return <div className="min-h-dvh bg-[#eef1ea] text-neutral-900 dark:bg-[#15181a] dark:text-white"><GlassToaster side="bottom" />
    <GlassNavbar><GlassNavbarBrand href="#numbers">Lanterns</GlassNavbarBrand><GlassNavbarLinks>{link('numbers', 'Numbers')}{link('course', 'The way')}{link('finish', 'Finish')}</GlassNavbarLinks><GlassNavbarActions><GlassNotificationBell variant="plain" items={news} onItemsChange={(n) => { log('news', n.length, n.filter((x) => !x.read).length); setNews(n) }} /><GlassNavbarAction onClick={() => { setMe(null); setRunners(null); setAt('numbers') }}>Sign out</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-4xl px-4 py-8 pb-40">
      {at === 'numbers' && <><h1 className="mb-4 text-2xl font-semibold">Numbers</h1>{!runners ? <p role="status">Fetching the list</p> : <GlassPanel className="p-2"><GlassItemGroup aria-label="Runners">{runners.map((r) => <GlassItem key={r.bib} title={r.name} description={`${r.bib}, ${r.km} km`} meta={r.ms !== undefined ? clock(r.ms) : r.status === 'cancelled' ? 'Not coming' : ''} onClick={() => setOpen(r.bib)} swipeActions={r.status === 'valid' ? [{ label: 'Not coming', tone: 'red', removes: false, icon: <HugeiconsIcon icon={Mail01Icon} />, onSelect: async () => { await wait(300); change(r.bib, { status: 'cancelled' }) } } as any] : undefined} />)}</GlassItemGroup></GlassPanel>}</>}
      {at === 'course' && <><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-semibold">The way</h1><GlassTabs aria-label="How far" size="sm" value={km} onValueChange={(v) => { log('km', v); setKm(v) }} options={[{ value: '5', label: '5 km' }, { value: '10', label: '10 km' }]} /></div>
        <div className="flex flex-col gap-4 sm:flex-row"><GlassPanel className="p-2 sm:w-60"><GlassItemGroup aria-label="Places">{places.map((p) => <GlassItem key={p.id} title={p.label} onClick={() => setPlace(p.id!)} selected={place === p.id} />)}</GlassItemGroup></GlassPanel>
          <GlassMap ref={map} aria-label="The way" places={places} shapes={shapes} selected={place} onSelectedChange={(s) => { log('place', s); setPlace(s) }} onValueCommit={(v: any) => log('rest', +v.zoom.toFixed(1))} actions={<GlassButtonGroupItem aria-label="The whole way" onClick={() => map.current?.fit()}>◎</GlassButtonGroupItem>} className="h-96 sm:flex-1" /></div></>}
      {at === 'finish' && <><h1 className="mb-4 text-2xl font-semibold">Finish</h1><div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <GlassStopwatch key={swKey} aria-label="The run" running={going} defaultValue={now()} laps={laps} lapName={(n) => `Home ${n}`} onLapsChange={(l) => { log('laps', l.length); if (l.length) setLaps(l) }} onReset={() => { log('reset'); setAsk(true) }} onRunningChange={(r, ms) => { log('running', r); base.current = ms; since.current = Date.now(); setGoing(r); setGate(true) }} />
        <div className="w-full max-w-sm flex-1"><GlassBarcodeScanner continuous active={scan} onActiveChange={(a) => { log('scan', a); setScan(a) }} stream={stream} detector={reader} onScan={({ value, typed }) => { log('read', value, !!typed); home(value) }} disabled={!gate} /></div></div></>}
      <p data-s="" className="mt-8 text-xs break-all">{JSON.stringify({ at, open, km, place, step, going, laps: laps.length, scan, news: news.length, unread: news.filter((n) => !n.read).length, st: runners?.map((r) => r.status[0]).join(''), names: runners?.map((r) => r.name.slice(0, 5)) })}</p>
    </main>
    <GlassSheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}><GlassSheetContent><GlassSheetTitle>{one?.name ?? 'Runner'}</GlassSheetTitle><GlassSheetBody>{one && <GlassTicket title="The lantern run" description={`${one.km} km, from the boathouse`} status={one.status} details={[{ label: 'Runner', value: one.name }, { label: 'Start', value: one.km === '5' ? '18:30' : '18:00' }, { label: 'Gate', value: 'B' }, ...(one.ms !== undefined ? [{ label: 'Time', value: clock(one.ms) }] : [])]} code={`https://lanterns.example/${one.bib}`} number={one.bib}>
      <div className="flex flex-wrap gap-2">{one.status === 'valid' && <><GlassSoftButton onClick={() => setGive(true)}>Give it on</GlassSoftButton><GlassSoftButton onClick={() => change(one.bib, { status: 'cancelled' })}>Not coming</GlassSoftButton></>}{one.status === 'cancelled' && <GlassSoftButton onClick={() => change(one.bib, { status: 'valid' })}>Coming after all</GlassSoftButton>}</div></GlassTicket>}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={give} onOpenChange={setGive}><GlassDialogContent><GlassDialogTitle>Who runs instead?</GlassDialogTitle><GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { await wait(500); if (v.who === 'Piotr') return { who: 'Piotr has a number already.' }; change(open!, { name: v.who }); setGive(false); toast.success('Given on', { description: v.who }) }}><GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write a name.</GlassFieldError><GlassFieldError match="customError" /></GlassField><GlassFormMessage /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Give on</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Clear the times?</GlassDialogTitle><GlassDialogDescription>{laps.length} are home.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose onClick={() => setSwKey((k) => k + 1)}>Keep them</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => { base.current = 0; setLaps([]); setStep(0); setRunners((all) => all!.map((r) => r.status === 'used' ? { ...r, status: 'valid', ms: undefined } : r)) }}>Clear</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
