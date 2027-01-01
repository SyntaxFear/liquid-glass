'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Book01Icon, Camera01Icon, CarrotIcon, GuitarIcon, HeadphonesIcon, Home01Icon, Key01Icon, Mail01Icon, MusicNote01Icon, Notebook01Icon, Pen01Icon, StarIcon, UmbrellaIcon, Ticket01Icon, ChartLineIcon, Folder01Icon } from '@hugeicons/core-free-icons'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = (i: any) => <HugeiconsIcon icon={i} />
const ICONS: GlassIcon[] = [
  { name: 'umbrella', icon: I(UmbrellaIcon), group: 'Carried', keywords: ['rain'] }, { name: 'key', icon: I(Key01Icon), group: 'Carried' }, { name: 'book', icon: I(Book01Icon), group: 'Carried' }, { name: 'notebook', icon: I(Notebook01Icon), group: 'Carried' }, { name: 'pen', icon: I(Pen01Icon), group: 'Carried' }, { name: 'ticket', icon: I(Ticket01Icon), group: 'Carried' },
  { name: 'headphones', icon: I(HeadphonesIcon), group: 'With a plug' }, { name: 'camera', icon: I(Camera01Icon), group: 'With a plug' }, { name: 'guitar', icon: I(GuitarIcon), group: 'Music' }, { name: 'music-note', icon: I(MusicNote01Icon), group: 'Music' }, { name: 'carrot', icon: I(CarrotIcon), group: 'Odd things' }, { name: 'star', icon: I(StarIcon), group: 'Odd things', label: 'Something else' },
]
type Thing = { id: string; name: string; kind?: string; days: number; worth: number; place?: string; children?: Thing[] }
const START: Thing[] = [
  { id: 'A', name: 'Room A', days: 0, worth: 0, children: [
    { id: 'A1', name: 'Shelf A1, umbrellas', days: 0, worth: 0, children: [{ id: 't1', name: 'Blue umbrella, wooden handle', kind: 'umbrella', days: 4, worth: 20, place: 'Tram' }, { id: 't2', name: 'Black umbrella', kind: 'umbrella', days: 41, worth: 8, place: 'Bus' }] },
    { id: 'A2', name: 'Shelf A2, keys', days: 0, worth: 0, children: [{ id: 't3', name: 'Three keys on a red string', kind: 'key', days: 1, worth: 5, place: 'Park' }] } ] },
  { id: 'B', name: 'Room B', days: 0, worth: 0, children: [{ id: 't4', name: 'Guitar in a soft case', kind: 'guitar', days: 12, worth: 340, place: 'Station' }, { id: 't5', name: 'Camera without a strap', kind: 'camera', days: 90, worth: 410, place: 'Tram' }] },
  { id: 'C', name: 'The old store', days: 0, worth: 0, children: [] },
]
const OLD: Thing[] = [{ id: 't6', name: 'Carrot of felt, one metre', kind: 'carrot', days: 400, worth: 15, place: 'Park' }, { id: 't7', name: 'Headphones', kind: 'headphones', days: 380, worth: 60, place: 'Bus' }]
const leaves = (t: Thing[]): Thing[] => t.flatMap((x) => (x.children ? leaves(x.children) : [x]))
const without = (t: Thing[], ids: string[]): Thing[] => t.filter((x) => x.children || !ids.includes(x.id)).map((x) => (x.children ? { ...x, children: without(x.children, ids) } : x))
const sum = (t: Thing) => (t.children ? leaves([t]).reduce((a, x) => a + x.worth, 0) : t.worth)
const columns: GlassTreeTableColumn<Thing>[] = [
  { accessor: 'name', header: 'Thing' },
  { accessor: 'days', header: 'Here', align: 'end', width: 84, cell: (t) => (t.children ? `${leaves([t]).length} things` : `${t.days} days`) },
  { accessor: 'worth', header: 'Worth', align: 'end', width: 84, cell: (t) => `€${sum(t)}` },
]
const CLAIMS = [
  { id: 'c1', thing: 't1', who: 'Maren Holt', ask: 'A blue umbrella', note: 'I left it in tram 4 on Monday. The handle is of wood and a little burnt.' },
  { id: 'c2', thing: 't4', who: 'Idris Bello', ask: 'My guitar', note: 'Soft case, a sticker of a whale inside.' },
  { id: 'c3', thing: 't5', who: 'Signe Dahl', ask: 'A camera', note: 'The last picture is of a goat.' },
]
const MONTHS: Record<string, [string, [string, number][]][]> = {
  October: [['Tram', [['Umbrellas', 44], ['Gloves', 21], ['Books', 12]]], ['Bus', [['Phones', 30], ['Hats', 18]]], ['Park', [['Balls', 14], ['Keys', 9]]], ['Station', [['Suitcases', 11], ['Guitars', 2]]]],
  November: [['Tram', [['Umbrellas', 91], ['Gloves', 60], ['Books', 9]]], ['Bus', [['Phones', 22], ['Hats', 40], ['Scarves', 31]]], ['Park', [['Keys', 4]]], ['Station', [['Suitcases', 17]]]],
  December: [],
}
/** A drawn picture in place of the camera. */
const useTag = (on: boolean, tag: string) => {
  const [stream, setStream] = useState<MediaStream>(); const t0 = useRef(0)
  useEffect(() => { if (!on) return; const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!; const draw = () => { x.fillStyle = '#4a5560'; x.fillRect(0, 0, 960, 720); x.fillStyle = '#f5efe2'; x.fillRect(300, 180, 360, 300); x.fillStyle = '#111'; for (let i = 0; i < 40; i++) x.fillRect(360 + i * 6, 260, i % 3 ? 2 : 4, 120) }
    const m = c.captureStream(); draw(); t0.current = performance.now(); setStream(m); const i = setInterval(draw, 100); return () => { clearInterval(i); m.getTracks().forEach((t) => t.stop()); setStream(undefined) } }, [on])
  const detector: GlassBarcodeDetector = { detect: async () => (performance.now() - t0.current > 1200 ? [{ rawValue: tag, format: 'code_128', boundingBox: { x: 360, y: 260, width: 240, height: 120 } }] : []) }
  return { stream, detector }
}
let sends = 0
export const App = () => {
  const [page, setPage] = useState('counter')
  const [news, setNews] = useToastNotifications({ from: (t: any) => ({ group: t.type === 'error' ? 'Trouble' : 'Counter' }) })
  const [things, setThings] = useState(START)
  const [picked, setPicked] = useState<string[]>([])
  const [claims, setClaims] = useState<typeof CLAIMS | null>(null)
  const [month, setMonth] = useState('October')
  const [at, setAt] = useState<number | null>(null)
  const [scan, setScan] = useState(false)
  const [tag, setTag] = useState('')
  const [kind, setKind] = useState<string | null>(null)
  const [board, setBoard] = useState(false)
  const [round, setRound] = useState(0)
  const [ask] = useState(() => createConfirm())
  const { stream, detector } = useTag(scan, 'LP-' + (1040 + round))
  useEffect(() => { const t = setTimeout(() => setClaims(CLAIMS), 900); return () => clearTimeout(t) }, [])
  const data = useMemo(() => MONTHS[month].map(([label, c]) => ({ label, children: c.map(([label, value]) => ({ label, value })) })), [month])
  const flat = data.flatMap((g) => g.children.map((c) => ({ ...c, group: g.label })))
  const give = (ids: string[], who: string) => { const was = things; setThings((t) => without(t, ids)); setPicked((p) => p.filter((x) => !ids.includes(x))); toast.success(`${ids.length === 1 ? 'One thing' : ids.length + ' things'} handed out`, { description: who, action: { label: 'Undo', onAction: () => setThings(was) } }) }
  const answer = (id: string, yes: boolean) => { const c = claims!.find((x) => x.id === id)!; setClaims((a) => a!.filter((x) => x.id !== id)); if (yes) give([c.thing], c.who); else toast(`${c.who} was told no`, { action: { label: 'Undo', onAction: () => setClaims((a) => [c, ...a!]) } }) }
  const go = (v: string, name: string, icon: any, badge?: number) => <GlassSidebarMenuItem><GlassSidebarMenuButton current={page === v} onClick={() => setPage(v)}>{I(icon)} {name}</GlassSidebarMenuButton>{!!badge && <GlassSidebarMenuBadge>{badge}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>
  return <GlassSidebarProvider><GlassSidebar><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>{go('counter', 'Counter', Home01Icon)}{go('shelves', 'Shelves', Folder01Icon)}{go('claims', 'Claims', Mail01Icon, claims?.length)}{go('numbers', 'Numbers', ChartLineIcon)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent></GlassSidebar>
    <GlassSidebarInset>
      <div className="flex items-center gap-3 p-4"><GlassSidebarTrigger /><h1 className="min-w-0 flex-1 truncate text-xl font-semibold">Lost and found</h1><GlassThemeSwitcher compact storageKey={null} /><GlassNotificationBell items={news} onItemsChange={setNews} maxVisible={2} /></div>
      <main className="w-full max-w-3xl space-y-6 p-4 pb-24">
        {page === 'counter' && <GlassForm key={round} className="space-y-5" onReset={() => { setKind(null); setTag('') }} onSubmit={async (v: any) => { log('form ' + JSON.stringify(v)); await wait(500); if (sends++ === 0) return { tag: 'This tag is on something else. Take another.' }; const id = v.tag; setThings((t) => t.map((r) => (r.id === 'B' ? { ...r, children: [{ id, name: v.what, kind: v.kind, days: 0, worth: 0, place: v.place }, ...r.children!] } : r))); toast.success('Put on a shelf', { description: `${v.what}, ${id}` }); setRound((r) => r + 1); setKind(null); setTag('') }}>
          <div className="flex items-end gap-4"><GlassField name="kind" className="w-auto shrink-0"><GlassFieldLabel>Kind</GlassFieldLabel><GlassIconPicker size="lg" icons={ICONS} required value={kind} onValueChange={(k) => { log('icon ' + k); setKind(k) }} suggested={['umbrella', 'key']} /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
            <GlassField name="place" className="min-w-0 flex-1"><GlassFieldLabel>Found in</GlassFieldLabel><GlassSelect aria-label="Found in" defaultValue="Tram" options={['Tram', 'Bus', 'Park', 'Station'].map((v) => ({ value: v, label: v }))} className="w-full" /></GlassField></div>
          <GlassField name="tag"><GlassFieldLabel>Tag</GlassFieldLabel><GlassInputGroup className="w-full"><GlassInputGroupInput value={tag} onValueChange={setTag} required placeholder="LP-0000" autoComplete="off" /><GlassInputGroupButton onClick={() => setScan(true)}>Scan</GlassInputGroupButton></GlassInputGroup><GlassFieldError match="valueMissing">Every thing has a tag.</GlassFieldError><GlassFieldError /></GlassField>
          <GlassField name="what"><GlassFieldLabel>What it looks like</GlassFieldLabel><GlassTextarea inputMode="none" rows={2} required className="w-full" /><GlassFieldHint>Colour, marks, what is in it.</GlassFieldHint><GlassFieldError match="valueMissing">Say a word or two.</GlassFieldError></GlassField>
          <GlassSoftButton onClick={() => setBoard((b) => !b)} aria-expanded={board}>{board ? 'Hide the keyboard' : 'Show the keyboard'}</GlassSoftButton>
          {board && <GlassVirtualKeyboard className="w-full" layout="qwertz" extra={['€', 'cm']} />}
          <GlassFormMessage /><div className="flex gap-3"><GlassFormSubmit>Put on a shelf</GlassFormSubmit><GlassFormReset>Start anew</GlassFormReset></div>
        </GlassForm>}
        {page === 'shelves' && <><GlassTreeTable aria-label="Shelves" columns={columns} data={things} icon={(t, open) => t.children ? I(Folder01Icon) : ICONS.find((i) => i.name === t.kind)?.icon} defaultExpanded={['A']} selectable selected={picked} onSelectedChange={(s) => { log('sel ' + s); setPicked(s) }} loadChildren={async () => { await wait(700); if (!W.tried) { W.tried = 1; throw new Error('no') } setThings((t) => t.map((r) => (r.id === 'C' ? { ...r, children: OLD } : r))) }} />
          <div className="flex items-center gap-3"><GlassButton disabled={!picked.length} onClick={async () => { if (await ask()) give(picked, 'Sold for the city') }}>{picked.length ? `Sell ${picked.length}` : 'Sell'}</GlassButton><p role="status" className="text-sm">{leaves(things).length} things on the shelves</p></div></>}
        {page === 'claims' && (claims ? <GlassCardStack aria-label="Claims" className="mx-auto min-h-64 max-w-80" empty="Nobody is waiting">{claims.map((c) => <article key={c.id} className="flex h-full flex-col gap-1"><h3 className="text-[17px] leading-6 font-semibold">{c.who}</h3><p className="text-[13px] opacity-70">{c.ask}</p><p className="mt-2 text-sm leading-6">{c.note}</p><div className="mt-auto flex gap-2 pt-4"><GlassSoftButton size="lg" variant="solid" className="flex-1" onClick={() => answer(c.id, true)}>Hand out</GlassSoftButton><GlassSoftButton size="lg" className="flex-1" onClick={() => answer(c.id, false)}>Not theirs</GlassSoftButton></div></article>)}</GlassCardStack> : <p>Fetching the claims</p>)}
        {page === 'numbers' && <GlassPanel className="space-y-4 p-5"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-[17px] leading-6 font-semibold">What was lost, and where</h2><GlassTabs aria-label="Month" size="sm" value={month} onValueChange={(m) => { setMonth(m); setAt(null) }} options={Object.keys(MONTHS).map((m) => ({ value: m, label: m }))} /></div>
          <GlassTreemap aria-label={`Lost in ${month}`} data={data} active={at} onActiveChange={(a) => { log('tile ' + a); setAt(a) }} empty="Nothing counted yet" valueLabel="Things" groupLabel="Place" />
          <div className="flex items-center gap-3"><GlassSoftButton onClick={() => setAt(flat.length ? flat.reduce((b, x, i) => (x.value > flat[b].value ? i : b), 0) : null)}>The most</GlassSoftButton><p id="atw">{at === null ? 'Point at one' : `${flat[at]?.label} (${flat[at]?.group})`}</p></div></GlassPanel>}
      </main>
    </GlassSidebarInset>
    <GlassDialog open={scan} onOpenChange={setScan}><GlassDialogContent><GlassDialogTitle>Scan the tag</GlassDialogTitle><GlassDialogDescription>Hold the bars in the frame.</GlassDialogDescription>{stream && <GlassBarcodeScanner defaultActive stream={stream} detector={detector} className="mt-4" onScan={({ value, typed }) => { log(`scan ${value} ${typed}`); setTag(value); setTimeout(() => setScan(false), 600) }} />}</GlassDialogContent></GlassDialog>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Sell {picked.length}?</GlassDialogTitle><GlassDialogDescription>They leave the shelves.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Sell</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </GlassSidebarProvider>
}
