// A bee keeper: hives on a map, their weight against the heat of the day, a hive that is moved or given up; a label for the jar with its own colours; jars sent to somebody; the same footer under every page.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMap, type GlassMapHandle, type GlassMapTile, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
function tiles({ z, x, y, dark }: GlassMapTile) { const n = (x * 7 + y * 13) % 3, c = dark ? ['#1d2a1f', '#22301f', '#1c261f'][n] : ['#dcebc8', '#e6efcf', '#d2e6c4'][n]; return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${c}" d="M0 0h256v256H0z"/><path stroke="${dark ? '#4a4e57' : '#fff'}" stroke-width="5" fill="none" d="M0 ${90 + n * 20}C90 60 150 190 256 ${90 + ((x * 7 + 7 + y * 13) % 3) * 20}"/><text x="8" y="20" font-size="11" fill="#888">${z}/${x}/${y}</text></svg>`) }
type Hive = { id: string; name: string; lat: number; lng: number; queen: string; color: string }
const HIVES: Hive[] = [
  { id: 'lime', name: 'Under the lime', lat: 46.0512, lng: 14.5061, queen: '2025, blue', color: '#0a6cd6' }, { id: 'brook', name: 'By the brook', lat: 46.0584, lng: 14.5192, queen: '2026, white', color: '#168529' },
  { id: 'wall', name: 'Behind the wall', lat: 46.0471, lng: 14.5230, queen: '2024, green', color: '#b84a00' }, { id: 'hill', name: 'On the hill', lat: 46.0640, lng: 14.4990, queen: '2026, white', color: '#8e4ec6' },
]
type Day = { id: string; hive: string; heat: number; kilos: number; bees: number }
const DAYS: Day[] = HIVES.flatMap((h, i) => Array.from({ length: 9 }, (_, d) => ({ id: `${h.name}, ${d + 1} June`, hive: h.name, heat: Math.round((12 + d * 2 + i) * 10) / 10, kilos: Math.round((18 + i * 4 + d * (1.6 - i * 0.3) + Math.sin(d * 2 + i) * 2) * 10) / 10, bees: 20000 + i * 9000 })))
const PAGES = ['Hives', 'Honey', 'Send'] as const
export function App() {
  const [page, setPage] = useState<(typeof PAGES)[number]>('Hives'), [dark, setDark] = useState(false), [hives, setHives] = useState(HIVES), [cover, setCover] = useState('linear-gradient(135deg, #ffcc00, #ff8d28)'), [name, setName] = useState('Lime blossom'), [jars, setJars] = useState<number | null>(12), [lang, setLang] = useState('en')
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const go = (p: (typeof PAGES)[number]) => (e: { preventDefault(): void }) => { e.preventDefault(); setPage(p); scrollTo(0, 0) }
  return <div className="flex min-h-dvh flex-col bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#">Four Hives</GlassNavbarBrand><GlassNavbarLinks>{PAGES.map((p) => <GlassNavbarLink key={p} href={`#${p}`} current={p === page} onClick={go(p)}>{p}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pt-4 pb-10">
      {page === 'Hives' && <Hives hives={hives} setHives={setHives} />}
      {page === 'Honey' && <div className="grid gap-6 md:grid-cols-2"><div className="relative isolate flex h-80 items-end rounded-3xl p-5" style={{ background: cover }}><GlassCard className="w-full p-4"><p className="text-xl font-semibold">{name || 'No name yet'}</p><p>Four Hives, 500 g</p></GlassCard></div>
        <GlassPanel className="flex flex-col gap-5 p-5"><GlassField name="name"><GlassFieldLabel>Name of the honey</GlassFieldLabel><GlassInput className="w-full" value={name} onChange={(e) => setName(e.target.value)} /></GlassField>
          <GlassField name="cover"><GlassFieldLabel>Colours of the label</GlassFieldLabel><GlassGradientPicker className="w-full" value={cover} onValueChange={setCover} onValueCommit={(v) => say('commit', v)} presets={[{ value: 'linear-gradient(90deg, #7a3b00, #ffb000)', label: 'Forest' }, { value: 'radial-gradient(circle, #fff3c4, #ffcc00)', label: 'Acacia' }]} /></GlassField>
          <GlassField name="jars"><GlassFieldLabel>Jars</GlassFieldLabel><GlassNumberInput value={jars} onValueChange={setJars} min={0} /><GlassFieldHint>Half a kilo each</GlassFieldHint></GlassField>
          <GlassSheet><GlassSheetTrigger>From the kilos</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>How many jars</GlassSheetTitle><GlassSheetBody><GlassCalculator className="mx-auto" onResult={(r) => setJars(Math.max(0, Math.floor(r)))} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Take {jars ?? 0}</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet></GlassPanel></div>}
      {page === 'Send' && <Send jars={jars ?? 0} name={name} cover={cover} />}
    </main>
    <GlassFooter className="mx-auto mt-auto max-w-5xl"><GlassFooterBrand href="#" description="Honey from four places, since 2019.">Four Hives</GlassFooterBrand>
      <GlassFooterLinks><GlassFooterGroup title="Pages">{PAGES.map((p) => <GlassFooterLink key={p} href={`#${p}`} current={p === page} onClick={go(p)}>{p}</GlassFooterLink>)}</GlassFooterGroup><GlassFooterGroup title="Bees"><GlassFooterLink href="#a">Swarm on your roof?</GlassFooterLink><GlassFooterLink href="#b">Courses</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Hives">{hives.map((h) => <GlassFooterLink key={h.id} href={`#${h.id}`}>{h.name}</GlassFooterLink>)}</GlassFooterGroup></GlassFooterLinks>
      <GlassFooterEnd>© 2027 Four Hives<GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterActions><GlassNativeSelect variant="soft" size="sm" aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value)} options={[{ value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }]} /></GlassFooterActions></GlassFooterEnd></GlassFooter>
    <GlassToaster />
  </div>
}
function Hives({ hives, setHives }: { hives: Hive[]; setHives: (f: (h: Hive[]) => Hive[]) => void }) {
  const [at, setAt] = useState<string | null>(null), [days, setDays] = useState<Day[] | null>(null), [point, setPoint] = useState<number | null>(null), [move, setMove] = useState(false), [view, setView] = useState<GlassMapView | null>(null), map = useRef<GlassMapHandle>(null), fails = useRef(0), [warm, setWarm] = useState(0), [size, setSize] = useState('no')
  useEffect(() => { const t = setTimeout(() => setDays(DAYS), 1100); return () => clearTimeout(t) }, [])
  const shown = useMemo(() => (days ?? []).filter((d) => hives.some((h) => h.name === d.hive) && d.heat >= warm), [days, hives, warm]), hive = hives.find((h) => h.id === at)
  const read = point == null ? null : shown[point]
  return <><div className="flex flex-col gap-4 md:flex-row">
    <div className="flex flex-col gap-4 md:w-64"><GlassListbox aria-label="Hives" className="w-full" value={at ?? ''} onValueChange={(v) => setAt(v)} options={hives.map((h) => ({ value: h.id, label: h.name }))} />
      {hive && <GlassPanel className="flex flex-col gap-3 p-4"><p className="font-semibold">{hive.name}</p><p className="text-sm">Queen of {hive.queen}</p><GlassButton size="sm" onClick={() => { setView({ lat: hive.lat, lng: hive.lng, zoom: 15 }); setMove(true) }}>Move it</GlassButton>
        <GlassHoldButton variant="soft" pendingLabel="Taking it down" errorLabel="Still there" onConfirm={async () => { await wait(600); if (fails.current++ < 1) throw new Error('no'); const was = hives; setHives((all) => all.filter((h) => h.id !== hive.id)); setAt(null); toast(`${hive.name} is gone`, { action: { label: 'Undo', onAction: () => { setHives(() => was); setAt(hive.id) } } }) }}>Hold to give it up</GlassHoldButton></GlassPanel>}</div>
    <GlassMap ref={map} aria-label="Hives" tiles={tiles} className="h-96 md:flex-1" attribution="Four Hives" maxZoom={18} places={hives.map((h) => ({ id: h.id, label: h.name, lat: h.lat, lng: h.lng, color: h.color, detail: `Queen of ${h.queen}` }))} selected={at} onSelectedChange={(v) => { say('sel', v); setAt(v) }}
      shapes={hive ? [{ kind: 'area', label: 'Where they fly', color: hive.color, points: Array.from({ length: 40 }, (_, i): [number, number] => [hive.lat + 0.006 * Math.sin((i * Math.PI) / 20), hive.lng + 0.0086 * Math.cos((i * Math.PI) / 20)]) }] : undefined} actions={<GlassButtonGroupItem aria-label="All hives" onClick={() => map.current?.fit()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg></GlassButtonGroupItem>} />
  </div>
  <section className="flex flex-col gap-4"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-[17px] leading-6 font-semibold">Do they bring more when it is warm?</h2><GlassTabs aria-label="Bees" size="sm" value={size} onValueChange={setSize} options={[{ value: 'no', label: 'Points' }, { value: 'yes', label: 'How many bees' }]} /></div>
    <GlassScatterPlot aria-label="Weight by heat" data={shown} x="heat" xLabel="Heat" xFormat={{ style: 'unit', unit: 'celsius' }} y="kilos" yLabel="Weight" format={{ style: 'unit', unit: 'kilogram' }} size={size === 'yes' ? 'bees' : undefined} sizeLabel="Bees" label="id" group="hive" groups={hives.map((h) => ({ key: h.name, color: h.color }))} active={point} onActiveChange={(v) => { say('point', v); setPoint(v) }} empty={days ? 'No day was that warm' : 'Weighing'} />
    <p data-read="">{read ? `${read.id}: ${read.kilos} kg at ${read.heat}°` : 'Point at a day.'}</p>
    <GlassField name="warm"><GlassFieldLabel>Only days from {warm}°</GlassFieldLabel><RangeSlider value={warm} onChange={setWarm} min={0} max={40} /></GlassField></section>
  <GlassDialog open={move} onOpenChange={setMove}><GlassDialogContent><GlassDialogTitle>Where to?</GlassDialogTitle><GlassDialogDescription>Bring the new place to the middle.</GlassDialogDescription>
    {view && <div className="relative"><GlassMap aria-label="The new place" tiles={tiles} value={view} onValueChange={setView} className="h-64" /><span aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 size-4 -translate-1/2 rounded-full border-2 border-black bg-white" /></div>}
    <GlassDialogFooter><GlassDialogClose>Leave it</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setHives((all) => all.map((h) => (h.id === at ? { ...h, lat: view!.lat, lng: view!.lng } : h))); toast.success('Moved') }}>Put it here</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></>
}
function Send({ jars, name, cover }: { jars: number; name: string; cover: string }) {
  const [sent, setSent] = useState<{ to: string } | null>(null), tries = useRef(0)
  if (sent) return <div className="flex flex-col items-center gap-5"><GlassReceipt title={name} description="Four Hives" details={[{ label: 'To', value: sent.to }, { label: 'Parcel', value: 'FH-881', copy: true }]} items={[{ id: 'j', title: name, description: 'Jar, 500 g', price: 8.5, quantity: jars }]} adjustments={[{ label: 'Post', amount: jars > 6 ? 'Free' : 6.9 }]} currency="EUR">Keep it out of the sun.</GlassReceipt><GlassButton onClick={() => setSent(null)}>Send another</GlassButton></div>
  return <GlassForm summary="Not yet" className="mx-auto w-full max-w-lg" onSubmit={async (v: any) => { say('send', v); await wait(700); if (tries.current++ < 1) throw new Error('post'); setSent({ to: `${v['to.line1']}, ${v['to.city']}` }) }}>
    <div className="flex items-center gap-3"><span className="size-10 rounded-xl" style={{ background: cover }} /><p>{jars} × {name}</p></div>
    <GlassAddressInput name="to" legend="Who gets them" required autoComplete="off" suggested={['SI', 'AT', 'IT']} defaultValue={{ country: 'SI' }} />
    <GlassFormMessage error="The post did not answer." /><div className="flex justify-end gap-3"><GlassFormReset /><GlassFormSubmit pendingLabel="Packing">Send them</GlassFormSubmit></div></GlassForm>
}
