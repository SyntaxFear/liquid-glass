// A property agent's handover of a flat: the plan with its rooms, damp in each, marks on the plan, the keys by their codes, what stays, the protocol.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const Plan = () => <svg role="img" aria-label="The flat from above" viewBox="0 0 480 260" className="block h-auto w-full bg-[#e4ebf2] text-[#3d5066]"><path d="M40 30h400v200H40zM200 30v70M200 150v80M290 230v-90M290 90V30M200 100h20M270 90h20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" /><g fill="currentColor" fontSize="14" textAnchor="middle"><text x="150" y="122">Kitchen</text><text x="245" y="188">Hall</text><text x="372" y="182">Bedroom</text></g></svg>
const ACCOUNTS = [{ value: 'n', name: 'Nino Dvali', email: 'nino@keys.example', status: 'online' as const }, { value: 'o', name: 'Omar Haddad', email: 'omar@keys.example' }]
const ROOMS = [{ id: 'kitchen', name: 'Kitchen', x: 24, y: 28 }, { id: 'hall', name: 'Hall', x: 51, y: 50 }, { id: 'bed', name: 'Bedroom', x: 88, y: 40 }]
const KEYS: Record<string, string> = { 'K-100': 'Front door', 'K-200': 'Cellar', 'K-300': 'Post box' }
const THINGS = ['Fridge', 'Oven', 'Curtains', 'Wardrobe', 'Lamp in the hall', 'Mirror', 'Shelves', 'Washing machine'].map((t, i) => ({ value: 't' + i, label: t, group: i < 2 || i === 7 ? 'Kitchen' : 'Rooms', disabled: i === 1 }))
const ZONES = [{ from: 0, label: 'Dry', tone: 'green' as const }, { from: 55, label: 'Damp', tone: 'orange' as const }, { from: 80, label: 'Wet', tone: 'red' as const }]
function useCamera() {
  const [stream, set] = useState<MediaStream>(), code = useRef<string | null>(null)
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), x = c.getContext('2d')!; const t = setInterval(() => { x.fillStyle = '#5a6068'; x.fillRect(0, 0, 640, 480); if (code.current) { x.fillStyle = '#fff'; x.fillRect(240, 180, 160, 120) } }, 60); set(c.captureStream()); (window as any).show = (v: string | null) => { code.current = v }; return () => clearInterval(t) }, [])
  const detector = useMemo(() => ({ detect: async () => code.current ? [{ rawValue: code.current, format: 'code_128', boundingBox: { x: 240, y: 180, width: 160, height: 120 } }] : [] }), [])
  return { stream, detector }
}
export function App() {
  const [who, setWho] = useState('n'), [page, setPage] = useState('plan'), [room, setRoom] = useState<string | null>(null)
  const [damp, setDamp] = useState<Record<string, number | null>>({ kitchen: null, hall: null, bed: null })
  const [marks, setMarks] = useState<{ room: string; words: string; png: string }[]>([]), [mark, setMark] = useState<string | null>(null)
  const [keys, setKeys] = useState<string[]>([]), [scan, setScan] = useState(false), [bad, setBad] = useState('')
  const [stay, setStay] = useState<string[]>(['t0', 't1']), [ask, setAsk] = useState(false)
  const { stream, detector } = useCamera()
  useEffect(() => { const t = setTimeout(() => setDamp({ kitchen: 71, hall: 38, bed: 84 }), 1200); return () => clearTimeout(t) }, [])
  const got = (v: string) => { say('code ' + v); if (!KEYS[v]) { setBad(v); return } setBad(''); setKeys((k) => k.includes(v) ? k : [...k, v]); if (new Set([...keys, v]).size === 3) toast.success('All three keys are here') }
  const PAGES = [['plan', 'Plan', marks.length], ['keys', 'Keys', keys.length], ['stay', 'What stays', stay.length], ['paper', 'Protocol', 0], ['set', 'Settings', 0]] as const
  return (
    <GlassSidebarProvider storageKey={null}>
      <GlassSidebar><GlassSidebarContent aria-label="Handover"><GlassSidebarGroup><GlassSidebarGroupLabel>14 Lake Street</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{PAGES.map(([v, l, n]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={page === v} onClick={() => setPage(v)}>{l}</GlassSidebarMenuButton>{n > 0 && <GlassSidebarMenuBadge>{n}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent>
        <GlassSidebarFooter><GlassUserMenu details side="top" align="start" size="lg" className="w-full" user={ACCOUNTS.find((a) => a.value === who)}><GlassUserMenuAccounts accounts={ACCOUNTS} value={who} onValueChange={(v) => { say('who ' + v); setTimeout(() => setWho(v), 200) }} /><GlassMenuSeparator /><GlassMenuItem onSelect={() => setPage('set')}>Settings</GlassMenuItem><GlassMenuItem onSelect={() => setAsk(true)}>End the handover</GlassMenuItem></GlassUserMenu></GlassSidebarFooter></GlassSidebar>
      <GlassSidebarInset className="flex min-w-0 flex-col gap-5 p-4 text-neutral-900 dark:text-white">
        <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-xl font-semibold">{PAGES.find((p) => p[0] === page)![1]}</h1></div>
        {page === 'plan' && <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-5"><GlassHotspots aria-label="Rooms" className="overflow-hidden rounded-3xl"><Plan />{ROOMS.map((r, i) => <GlassHotspot key={r.id} x={r.x} y={r.y} label={r.name} mark={i + 1} open={room === r.id} onOpenChange={(o) => { say(`spot ${r.id} ${o}`); setRoom((was) => o ? r.id : was === r.id ? null : was) }}><GlassPopoverTitle>{r.name}</GlassPopoverTitle><GlassPopoverDescription>{damp[r.id] == null ? 'Not measured yet' : `Damp: ${damp[r.id]} %`}, {marks.filter((m) => m.room === r.id).length} marks</GlassPopoverDescription><GlassSoftButton className="mt-3" onClick={() => { setRoom(null); setMark(r.id) }}>Mark a fault</GlassSoftButton></GlassHotspot>)}</GlassHotspots>
            <div className="flex flex-wrap gap-2">{ROOMS.map((r) => <GlassSoftButton key={r.id} onClick={() => setRoom(r.id)}>{r.name}</GlassSoftButton>)}<GlassSoftButton onClick={() => setDamp((d) => ({ ...d, kitchen: 48 }))}>Measure again</GlassSoftButton></div></div>
          <GlassPanel className="flex flex-col gap-4 p-5"><h2 className="font-semibold">Damp</h2><div className="flex flex-wrap justify-around gap-4">{ROOMS.map((r) => <GlassGauge key={r.id} label={r.name} value={damp[r.id]} zones={ZONES} target={50} format={(v) => `${v}%`} />)}</div>
            <ul className="flex flex-col gap-3">{marks.map((m, i) => <li key={i} className="flex items-center gap-3 text-sm"><img src={m.png} alt="" className="h-12 rounded-lg bg-white" /><span className="min-w-0 flex-1">{m.room}: {m.words}</span><GlassSoftButton size="sm" onClick={() => { const was = marks; setMarks(marks.filter((x) => x !== m)); toast('Taken away', { action: { label: 'Undo', onAction: () => setMarks(was) } }) }}>Remove</GlassSoftButton></li>)}</ul></GlassPanel></div>}
        {page === 'keys' && <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2"><GlassBarcodeScanner continuous active={scan} onActiveChange={(a) => { say('camera ' + a); setScan(a) }} stream={stream} detector={detector} onScan={({ value }) => got(value)} /><GlassPanel className="p-5"><ul className="text-sm">{Object.entries(KEYS).map(([c, n]) => <li key={c} className="flex h-10 items-center justify-between">{n}<span>{keys.includes(c) ? 'Here' : 'Missing'}</span></li>)}</ul><p role="status" className="min-h-5 text-sm">{bad && `No key has the code ${bad}`}</p></GlassPanel></div>}
        {page === 'stay' && <GlassPanel className="max-w-2xl p-5"><GlassField><GlassFieldLabel>What stays in the flat</GlassFieldLabel><GlassTransferList filterable fromLabel="Goes" toLabel="Stays" options={THINGS} value={stay} onValueChange={(v) => { say('stay ' + v); setStay(v) }} /></GlassField></GlassPanel>}
        {page === 'paper' && <GlassPanel className="flex max-w-md flex-col gap-4 p-5"><p className="text-sm">{keys.length} of 3 keys, {stay.length} things stay, {marks.length} marks.</p><div className="flex flex-wrap gap-3"><GlassDownloadButton label="The protocol" filename="handover.txt" disabled={!keys.length} onDownloaded={() => say('protocol')} onDownload={async ({ progress, signal }) => { for (let i = 1; i <= 5; i++) { await wait(150); if (signal.aborted) return; progress(i / 5) } return new Blob(['ok']) }} /><GlassConfetti active={keys.length === 3}><GlassButton disabled={keys.length < 3} onClick={() => setAsk(true)}>Hand the flat over</GlassButton></GlassConfetti></div></GlassPanel>}
        {page === 'set' && <GlassPanel className="flex max-w-md items-center justify-between gap-4 p-5"><span id="lk">Look</span><GlassThemeSwitcher size="sm" showLabel variant="plain" onValueChange={(v) => say('theme ' + v)} /></GlassPanel>}
      </GlassSidebarInset>
      <GlassDialog open={mark !== null} onOpenChange={(o) => { if (!o) setMark(null) }}><GlassDialogContent><GlassDialogTitle>Mark a fault</GlassDialogTitle><GlassForm onSubmit={async (v: any) => { say(JSON.stringify({ ...v, leak: String(v.leak).slice(0, 15) })); await wait(500); if (/nothing/i.test(v.words)) return { words: 'Say what is wrong.' }; setMarks((m) => [...m, { room: v.room, words: v.words, png: v.leak }]); setMark(null); toast.success('Marked') }}>
        <GlassField name="room"><GlassFieldLabel>Room</GlassFieldLabel><GlassSelect defaultValue={mark ?? 'hall'} className="w-full" options={ROOMS.map((r) => ({ value: r.id, label: r.name }))} /></GlassField>
        <GlassField name="leak"><GlassFieldLabel>Where</GlassFieldLabel><GlassDrawingCanvas required defaultBrush={{ thickness: 8 }}><Plan /></GlassDrawingCanvas><GlassFieldHint>A circle will do.</GlassFieldHint><GlassFieldError match="valueMissing">Mark the place first.</GlassFieldError></GlassField>
        <GlassField name="words"><GlassFieldLabel>What</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">In a word or two.</GlassFieldError><GlassFieldError match="customError" /></GlassField><GlassFormMessage /><div className="flex gap-2"><GlassFormReset /><GlassFormSubmit>Keep it</GlassFormSubmit></div></GlassForm></GlassDialogContent></GlassDialog>
      <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>End the handover?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setKeys([]); setMarks([]); setPage('plan'); toast('A new handover begins') }}>End it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
