// A wind farm's control room: the park on a map, one turbine with its camera, the curve it turns by, what the power is worth, and the log.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassMap, type GlassMapHandle, type GlassMapPlace, type GlassMapTile } from '@/components/liquid-glass/glass-map'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassCodeEditor, type GlassCodeProblem } from '@/components/liquid-glass/glass-code-editor'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const sea = ({ z, x, y, dark }: GlassMapTile) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${dark ? '#16222e' : (x + y) % 2 ? '#a9d3ec' : '#b6dbf0'}" d="M0 0h256v256H0z"/><text x="8" y="20" font-size="11" fill="#678">${z}/${x % 100}/${y % 100}</text></svg>`)}`
type Turbine = { id: string; name: string; lat: number; lng: number; mw: number; on: boolean }
const TURBINES: Turbine[] = Array.from({ length: 12 }, (_, i) => ({ id: `T${i + 1}`, name: `Turbine ${i + 1}`, lat: 54.9 + Math.floor(i / 4) * 0.012, lng: 7.6 + (i % 4) * 0.024 + Math.floor(i / 4) * 0.006, mw: i === 6 ? 0 : 6 + (i * 7) % 5, on: i !== 6 }))
const START = `{
  "start": 3.5,
  "full": 12,
  "stop": 25
}`
const read = (t: string): { ok?: any; problems: GlassCodeProblem[] } => { try { const o = JSON.parse(t); const at = (k: string) => t.split('\n').findIndex((l) => l.includes(`"${k}"`)) + 1 || 1; const problems: GlassCodeProblem[] = []; if (!(o.start < o.full)) problems.push({ line: at('full'), message: 'Full power comes after the start.' }); if (!(o.stop <= 34)) problems.push({ line: at('stop'), message: 'No turbine here stands more than 34 m/s.' }); return problems.length ? { problems } : { ok: o, problems } } catch { return { problems: [{ line: 1, message: 'This is not JSON.' }] } } }
const prices = (month: string) => { const [y, m] = month.split('-').map(Number), n = new Date(Date.UTC(y, m, 0)).getUTCDate(); return Array.from({ length: m === 10 && y === 2026 ? 16 : n }, (_, i) => { const at = (k: number) => 62 + m * 2 + 18 * Math.sin(k / 3 + m) + 6 * Math.sin(k * 2.1); const o = at(i), c = at(i + 1); return { day: `${month}-${String(i + 1).padStart(2, '0')}`, open: o, close: c, high: Math.max(o, c) + 4, low: Math.min(o, c) - 5 } }) }
const ACTIONS = ['Stop the park', 'Show all', 'Next page'] as const
const PAGES = ['Park', 'Curve', 'Price', 'Log'] as const
const H = 36e5
export function App() {
  const [page, setPage] = useState<(typeof PAGES)[number]>('Park'), [turbines, setTurbines] = useState<Turbine[]>([]), [sel, setSel] = useState<string | null>(null), [cam, setCam] = useState<string | null>(null), [only, setOnly] = useState(false)
  const [text, setText] = useState(START), { ok: curve, problems } = useMemo(() => read(text), [text]), [live, setLive] = useState(START), [tries, setTries] = useState(0)
  const [month, setMonth] = useState<string | null>('2026-10'), [days, setDays] = useState<ReturnType<typeof prices>>([]), [active, setActive] = useState<number | null>(null), [tone, setTone] = useState<'day' | 'week'>('day')
  const [log, setLog] = useState<GlassActivityEntry[]>(() => Array.from({ length: 9 }, (_, i) => ({ id: 'l' + i, people: [{ name: ['Ida Holm', 'Bo Lind', 'Sana Aziz'][i % 3] }], action: i < 4 ? 'checked the oil' : `climbed Turbine ${i}`, group: i < 4 ? 'oil' : undefined, time: Date.now() - (i + 1) * 5 * H })))
  const [keys, setKeys] = useState<Record<string, string>>({ 'Stop the park': 'mod+shift+x', 'Show all': 'alt+a', 'Next page': '' }), [settings, setSettings] = useState(false), [ask, setAsk] = useState(false), [listening, setListening] = useState(false)
  const map = useRef<GlassMapHandle>(null), view = useRef({ x: 0, y: 0 }), [aim, setAim] = useState({ x: 0, y: 0 })
  useEffect(() => { const t = setTimeout(() => setTurbines(TURBINES), 700); return () => clearTimeout(t) }, [])
  useEffect(() => { if (!month) return setDays([]); setActive(null); const t = setTimeout(() => setDays(prices(month)), 500); return () => clearTimeout(t) }, [month])
  // The last candle of this month goes on moving.
  useEffect(() => { if (page !== 'Price' || month !== '2026-10') return; const t = setInterval(() => setDays((d) => (d.length ? d.map((x, i) => { if (i < d.length - 1) return x; const close = x.close + (Math.random() - 0.4) * 3; return { ...x, close, high: Math.max(x.high, close), low: Math.min(x.low, close) } }) : d)), 900); return () => clearInterval(t) }, [page, month])
  const tell = (who: string, action: string) => setLog((l) => [{ id: 'n' + l.length, people: [{ name: who }], action, time: Date.now(), unread: true }, ...l])
  useEffect(() => { const t = setInterval(() => tell('Bo Lind', 'read the wind'), 9000); return () => clearInterval(t) }, [])
  useShortcut(keys['Stop the park'], () => { say('key stop'); setAsk(true) }, { enabled: !listening } as any)
  useShortcut(keys['Show all'], () => { say('key all'); setPage('Park'); map.current?.fit() })
  useShortcut(keys['Next page'], () => { say('key next'); setPage((p) => PAGES[(PAGES.indexOf(p) + 1) % 4]) })
  const shown = turbines.filter((t) => !only || !t.on), places: GlassMapPlace[] = shown.map((t) => ({ id: t.id, label: t.name, lat: t.lat, lng: t.lng, detail: t.on ? `${t.mw} MW` : 'Standing still', color: t.on ? '#168529' : '#c81e2a', icon: t.id.slice(1) }))
  const one = turbines.find((t) => t.id === cam), total = turbines.reduce((a, t) => a + (t.on ? t.mw : 0), 0)
  return (
    <GlassSidebarProvider>
      <GlassSidebar><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupLabel>Horns Bank</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>
        {PAGES.map((p) => <GlassSidebarMenuItem key={p}><GlassSidebarMenuButton current={page === p} onClick={() => setPage(p)}><I d={{ Park: 'M12 12v9M12 12 5 6M12 12l8-4M12 12l1 8', Curve: 'M4 20C10 20 10 5 20 5', Price: 'M7 4v16M17 6v14M4 8h6v7H4zM14 9h6v6h-6z', Log: 'M5 6h14M5 12h14M5 18h9' }[p]} /> {p}</GlassSidebarMenuButton>{p === 'Log' && log.filter((l) => l.unread).length > 0 && <GlassSidebarMenuBadge>{log.filter((l) => l.unread).length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}
        <GlassSidebarMenuItem><GlassSidebarMenuButton onClick={() => setSettings(true)}><I d="M4 8h16M4 16h16M9 5v6M15 13v6" /> Keys</GlassSidebarMenuButton></GlassSidebarMenuItem>
      </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent></GlassSidebar>
      <GlassSidebarInset><main className="flex min-w-0 flex-col gap-5 p-4 text-neutral-900 dark:text-white">
        <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="min-w-0 flex-1 truncate text-2xl font-semibold">{page}</h1><GlassChip tone={total ? 'green' : 'red'}>{total} MW</GlassChip><GlassAnalogClock size="sm" timeZone="Europe/Copenhagen" aria-label="At the park" /></div>
        {page === 'Park' && <div className="flex flex-col gap-4 lg:flex-row"><div className="flex flex-col gap-3 lg:w-60"><Switch label="Only what stands still" checked={only} onChange={setOnly} /><GlassListbox aria-label="Turbines" options={shown.map((t) => ({ value: t.id, label: t.name, trailing: `${t.mw} MW` }))} value={sel ?? ''} onValueChange={(v) => { say('list ' + v); setSel(v) }} className="max-h-72 w-full" /></div>
          <div className="flex min-w-0 flex-1 flex-col gap-3"><GlassMap ref={map} aria-label="The park" tiles={sea} minZoom={8} maxZoom={16} places={places} selected={sel} onSelectedChange={(s) => { say('map ' + s); setSel(s) }} attribution="Drawn" actions={<GlassButtonGroupItem aria-label="All of the park" onClick={() => map.current?.fit()}><I d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></GlassButtonGroupItem>} className="h-96" /><div className="flex flex-wrap gap-3"><GlassButton disabled={!sel} onClick={() => setCam(sel)}>Look at it</GlassButton><GlassButton onClick={() => setAsk(true)}>Stop the park</GlassButton>{keys['Stop the park'] && <span className="flex items-center gap-2 text-sm">or <GlassKbd keys={keys['Stop the park']} /></span>}</div></div></div>}
        {page === 'Curve' && <div className="flex max-w-2xl flex-col gap-4"><GlassCodeEditor title="curve.json" lang="json" value={text} onValueChange={setText} problems={problems} /><div className="flex items-center gap-3"><p role="status" className="flex-1 text-sm">{live === text ? 'The park turns by this.' : problems.length ? 'Not ready.' : 'Changed, not sent.'}</p><GlassButton disabled={live === text} onClick={() => setText(live)}>Put back</GlassButton><GlassActionButton disabled={!!problems.length || live === text} onAction={async () => { await wait(700); setTries(tries + 1); if (!tries) throw new Error('no'); setLive(text); tell('You', 'sent a new curve') }} pendingLabel="Sending" successLabel="Sent" errorLabel="Not sent">Send</GlassActionButton></div>{curve && <p className="text-sm">From {curve.start} to {curve.stop} m/s</p>}</div>}
        {page === 'Price' && <div className="flex max-w-3xl flex-col gap-4"><div className="flex flex-wrap items-end gap-3"><GlassField className="w-56"><GlassFieldLabel>Month</GlassFieldLabel><GlassMonthPicker today="2026-10-16" min="2025-11" max="2026-10" value={month} onValueChange={(m) => { say('month ' + m); setMonth(m) }} className="w-full" /></GlassField><GlassTabs aria-label="Candles" size="sm" value={tone} onValueChange={setTone} options={[{ value: 'day', label: 'Days' }, { value: 'week', label: 'Weeks' }]} /></div>
          <GlassCandlestickChart aria-label="Price of power" data={tone === 'day' ? days : days.filter((_, i) => i % 7 === 0).map((d, i) => { const w = days.slice(i * 7, i * 7 + 7); return { ...d, close: w[w.length - 1].close, high: Math.max(...w.map((x) => x.high)), low: Math.min(...w.map((x) => x.low)) } })} x="day" xLabel="Day" format={{ style: 'currency', currency: 'EUR' }} active={active} onActiveChange={(a) => { say('act ' + a); setActive(a) }} empty="No month" /><p className="text-sm">{active == null ? 'Point at a day.' : `Row ${active + 1}`}</p></div>}
        {page === 'Log' && <div className="max-w-xl"><div className="mb-3"><GlassButton size="sm" onClick={() => setLog((l) => l.map((x) => ({ ...x, unread: false })))}>All read</GlassButton></div><GlassActivityFeed aria-label="Log" hold items={log} /></div>}
      </main></GlassSidebarInset>
      <GlassSheet open={!!cam} onOpenChange={(o) => { if (!o) setCam(null) }} side="right"><GlassSheetContent><GlassSheetTitle>{one?.name ?? 'Turbine'}</GlassSheetTitle><GlassSheetDescription>{one?.on ? `${one.mw} MW` : 'Standing still'}</GlassSheetDescription><GlassSheetBody>
        <div className="relative mb-4 h-36 overflow-hidden rounded-2xl bg-[#8fd0ff]"><span className="absolute top-1/2 left-1/2 h-24 w-2 bg-white" style={{ translate: `${-aim.x * 60}px ${aim.y * 30}px` }} /></div>
        <div className="flex justify-center"><GlassJoystick label="Camera" onHold={(v, s) => { view.current = { x: view.current.x + v.x * s, y: view.current.y + v.y * s }; setAim(view.current) }} onValueChange={(v) => say(`joy ${v.x.toFixed(1)},${v.y.toFixed(1)}`)} /></div><p className="text-center text-sm tabular-nums">{aim.x.toFixed(1)} {aim.y.toFixed(1)}</p>
      </GlassSheetBody><GlassSheetFooter><GlassSheetClose>Close</GlassSheetClose><GlassSheetClose variant="solid" action={async () => { await wait(600); setTurbines((t) => t.map((x) => (x.id === cam ? { ...x, on: !x.on, mw: x.on ? 0 : 7 } : x))); tell('You', `${one?.on ? 'stopped' : 'started'} ${one?.name}`) }}>{one?.on ? 'Stop it' : 'Start it'}</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassDialog open={settings} onOpenChange={setSettings}><GlassDialogContent><GlassDialogTitle>Keys</GlassDialogTitle><div className="mt-3 flex flex-col gap-4">{ACTIONS.map((a) => <GlassField key={a}><GlassFieldLabel>{a}</GlassFieldLabel><GlassShortcutRecorder className="w-full" placeholder="None" value={keys[a]} onRecordingChange={setListening} onValueChange={(k) => { say(`${a}=${k}`); setKeys((o) => ({ ...o, [a]: k })) }} refuse={(k) => { const o = ACTIONS.find((x) => x !== a && keys[x] === k); return o ? `Used by ${o}` : null }} /></GlassField>)}</div><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Stop the park?</GlassDialogTitle><GlassDialogDescription>All of them stand still in two minutes.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const was = turbines; setTurbines((t) => t.map((x) => ({ ...x, on: false, mw: 0 }))); tell('You', 'stopped the park'); toast('The park stops', { action: { label: 'Undo', onAction: () => setTurbines(was) } }) }}>Stop</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
