'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, File02Icon, Folder01Icon, InboxIcon, Route01Icon, Settings01Icon, UserGroupIcon, SentIcon, Delete02Icon, LibraryIcon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { formatFileSize, GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Part = { id: string; name: string; mw: number; state: string; children?: Part[] }
const FARM: Part[] = [
  { id: 'north', name: 'North ridge', mw: 11.4, state: 'Turning', children: ['N1', 'N2', 'N3'].map((n, i) => ({ id: n, name: `Turbine ${n}`, mw: [4.1, 3.9, 3.4][i]!, state: 'Turning', children: [] })) },
  { id: 'sea', name: 'Sea wall', mw: 3.2, state: 'One stands', children: [{ id: 'S1', name: 'Turbine S1', mw: 3.2, state: 'Turning', children: [] }, { id: 'S2', name: 'Turbine S2', mw: 0, state: 'Stands', children: [] }] },
  { id: 'mast', name: 'Weather mast', mw: 0, state: 'Listening' },
]
const parts = (id: string): Part[] => [{ id: id + '-g', name: 'Gearbox', mw: 0, state: id === 'S2' ? 'Hot' : 'Good' }, { id: id + '-b', name: 'Blades', mw: 0, state: 'Good', children: [1, 2, 3].map((k) => ({ id: `${id}-b${k}`, name: `Blade ${k}`, mw: 0, state: k === 2 ? 'Worn' : 'Good' })) }, { id: id + '-y', name: 'Yaw motor', mw: 0, state: 'Good' }]
const COLUMNS: GlassTreeTableColumn<Part>[] = [{ accessor: 'name', header: 'Name' }, { accessor: 'state', header: 'State', width: 88 }, { accessor: 'mw', header: 'MW', align: 'end', width: 64, cell: (p) => (p.mw ? p.mw.toFixed(1) : '–') }]
const text = (words: string) => `data:text/plain,${encodeURIComponent(words)}`
const svg = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 90 60"><path fill="${c}" d="M0 0h90v60H0z"/><path d="M45 60V26" stroke="#fff" stroke-width="3"/><path d="M45 26 45 4M45 26l19 11M45 26 26 37" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`)}`
const FILES: GlassQuickLookFile[] = [
  { name: 'Blade 2, tip.svg', size: 182_000, src: svg('#2f6f8f') },
  { name: 'Oil, November.csv', size: 1240, src: text('Turbine,Litres,Iron\nN1,41,12\nN2,40,14\nS2,29,88\n') },
  { name: 'From the night shift.md', size: 640, src: text('# Night shift\n\nS2 stopped at 02:14 by itself. The gearbox was 94 degrees.\n\n- Lid open, **no smoke**\n- Called Ines\n') },
  { name: 'gearbox.log', size: 2200, src: '/nope.log' },
]
const ICONS = [['calendar', Calendar03Icon, 'Work'], ['route', Route01Icon, 'Work'], ['people', UserGroupIcon, 'Work'], ['send', SentIcon, 'Signs'], ['cog-wheel', Settings01Icon, 'Signs'], ['book', LibraryIcon, 'Signs'], ['folder', Folder01Icon, 'Signs']].map(([name, icon, group]: any) => ({ name, icon: <HugeiconsIcon icon={icon} />, group }))
const WORDS: Record<string, { label: string; value: number; tone?: any }[]> = {
  night: [['bearing', 42, 'red'], ['noise', 30], ['hot oil', 24, 'orange'], ['yaw', 17], ['ice', 14, 'blue'], ['sensor', 11], ['brake', 9], ['door', 5], ['mouse', 2]].map(([label, value, tone]: any) => ({ label, value, tone })),
  year: [['ice', 88, 'blue'], ['sensor', 61], ['bearing', 40, 'red'], ['lightning', 33, 'orange'], ['birds', 21], ['door', 17], ['noise', 12]].map(([label, value, tone]: any) => ({ label, value, tone })),
}
const answer = (id: string, n = 0) => ({ turbine: id, at: '2027-01-01T02:14:0' + n + 'Z', wind: { speed: 11.4 + n, from: 284, gusts: [14.1, 15.7, 13.2] }, rotor: { rpm: id === 'S2' ? 0 : 12.6, pitch: [4.1, 4.1, 4.2], brake: id === 'S2' }, oil: { celsius: id === 'S2' ? 94 : 61, litres: 41 }, notes: null, alarms: id === 'S2' ? [{ code: 'GBX-14', text: 'Gearbox too warm', since: '02:13' }] : [] })
let loads = 0, sends = 0
const PAGES = [['farm', 'The farm', Route01Icon], ['notes', 'Notes', InboxIcon], ['files', 'Files', File02Icon], ['space', 'Recorder', Settings01Icon]] as const
const MIN = ['00', '15', '30', '45']
export const App = () => {
  const [page, setPage] = useState('farm'), [ticked, setTicked] = useState<string[]>([]), [open, setOpen] = useState<string[]>(['sea'])
  const [look, setLook] = useState<string | null>(null), [data, setData] = useState<any>(null), [plan, setPlan] = useState(false), [visits, setVisits] = useState<any[]>([])
  const [when, setWhen] = useState('night'), [words, setWords] = useState<any[]>([]), [read, setRead] = useState<number | null>(null)
  const [files, setFiles] = useState(FILES), [logs, setLogs] = useState([{ label: 'Camera', value: 61e9 }, { label: 'Sound', value: 22e9 }, { label: 'Logs', value: 9.4e9 }, { label: 'Weather', value: 1.1e9 }]), [ask, setAsk] = useState(false)
  const [news, setNews] = useToastNotifications({ from: (t: any) => ({ group: t.data ?? 'Desk' }) }), [hour, setHour] = useState<any>(8), [price, setPrice] = useState<number | null>(62)
  useEffect(() => { if (page !== 'notes') return; setWords([]); const t = setTimeout(() => setWords(WORDS[when]!), 700); return () => clearTimeout(t) }, [page, when])
  useEffect(() => { if (!look) return; setData(null); const t = setTimeout(() => setData(answer(look)), 600); return () => clearTimeout(t) }, [look])
  useEffect(() => { const t = setTimeout(() => toast({ title: 'S2 stands', description: 'Gearbox 94 °C', type: 'warning', data: 'Alarms' } as any), 1200); return () => clearTimeout(t) }, [])
  const used = useMemo(() => logs, [logs]), unread = news.filter((n) => !n.read).length
  W.news = (t: string) => toast({ title: t, type: 'info', data: 'Alarms' } as any); W.grow = () => setData((d: any) => ({ ...d, wind: { ...d.wind, speed: 19 } }))
  return <GlassSidebarProvider className="min-h-dvh">
    <GlassSidebar className="w-56"><GlassSidebarContent aria-label="Wind desk"><GlassSidebarMenu>{PAGES.map(([v, n, i]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton href={`#${v}`} current={page === v} onClick={(e: any) => { e.preventDefault(); setPage(v) }}><HugeiconsIcon icon={i} />{n}</GlassSidebarMenuButton>{v === 'files' && files.length > 0 && <GlassSidebarMenuBadge>{files.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
    <div className="min-w-0 flex-1">
      <header className="flex items-center gap-3 p-4"><GlassSidebarTrigger /><h1 className="flex-1 text-xl font-semibold">{PAGES.find((p) => p[0] === page)![1]}</h1><GlassNotificationBell items={news} onItemsChange={(n) => { log(`news ${n.length}/${n.filter((x) => !x.read).length}`); setNews(n as any) }} /><GlassButton material="frosted" onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassButton></header>
      <main className="mx-auto w-full max-w-3xl space-y-6 p-4">
        {page === 'farm' && <><GlassTreeTable aria-label="The farm" columns={COLUMNS} data={FARM} selectable selected={ticked} onSelectedChange={(s) => { log('ticked ' + s); setTicked(s) }} expanded={open} onExpandedChange={(o) => { log('open ' + o); setOpen(o) }} loadChildren={async (r) => { await wait(600); if (r.id === 'S2' && !loads++) throw new Error('offline'); return parts(r.id) }} icon={(r, o) => <HugeiconsIcon icon={r.children ? Folder01Icon : File02Icon} />} />
          <div className="flex flex-wrap items-end gap-3"><GlassSelect label="Listen to" placeholder="A turbine" options={['N1', 'N2', 'N3', 'S1', 'S2'].map((v) => ({ value: v, label: v }))} value={look} onValueChange={setLook} /><GlassButton material="tinted" disabled={!ticked.length} onClick={() => setPlan(true)}>{ticked.length ? `Plan a visit (${ticked.length})` : 'Plan a visit'}</GlassButton></div>
          {look && (data ? <GlassJsonViewer title={`${look}.json`} data={data} search="Find a value" defaultExpanded={1} /> : <GlassPanel className="p-5"><p role="status">Asking {look}…</p></GlassPanel>)}
          {visits.length > 0 && <GlassPanel className="p-5"><h2 className="text-[17px] font-semibold">Visits</h2><ul id="visits">{visits.map((v, i) => <li key={i} className="flex items-center gap-2 [&_svg]:size-4">{ICONS.find((x) => x.name === v.mark)?.icon}{v.what}, {v.hour}:{v.min}, {v.for.join(' ')}</li>)}</ul></GlassPanel>}</>}
        {page === 'notes' && <><GlassTabs aria-label="When" value={when} onValueChange={(v) => { setRead(null); setWhen(v) }} options={[{ value: 'night', label: 'Tonight' }, { value: 'year', label: 'This year' }]} /><GlassPanel className="p-5"><GlassWordCloud aria-label="What the notes say" data={words} empty={<span>Reading the notes</span>} onActiveChange={(i) => { log('word ' + i); if (i != null) setRead(i) }} /></GlassPanel><p id="word">{read != null && words[read] ? `${words[read].label}: ${words[read].value}` : 'Point at a word'}</p>{read != null && words[read] && <GlassSoftButton onClick={() => { toast(`${words[read].label} sent to Ines`); log('sent ' + words[read].label) }}>Send it to Ines</GlassSoftButton>}</>}
        {page === 'files' && <GlassQuickLook files={files} onOpenChange={(o) => log('look ' + o)} onIndexChange={(i) => log('file ' + i)} actions={(f) => <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${f.name}`} onClick={() => { const was = files; setFiles(files.filter((x) => x !== f)); toast(`${f.name} deleted`, { action: { label: 'Undo', onAction: () => setFiles(was) } }) }}><HugeiconsIcon icon={Delete02Icon} /></GlassSoftButton>}>{files.length ? <GlassItemGroup className="max-w-md">{files.map((f: any, i) => <GlassItem key={f.name} asChild title={f.name} meta={formatFileSize(f.size ?? 0, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup> : <p>No files</p>}</GlassQuickLook>}
        {page === 'space' && <><GlassPanel className="space-y-5 p-5"><GlassStorageMeter label="Recorder on the mast" max={100e9} data={used} className="max-w-none" /><div className="flex gap-3"><GlassSoftButton onClick={() => setAsk(true)}>Empty the camera</GlassSoftButton><GlassSoftButton onClick={() => setLogs((l) => l.map((x) => (x.label === 'Sound' ? { ...x, value: x.value + 9e9 } : x)))}>Record</GlassSoftButton></div></GlassPanel>
          <GlassField className="w-full max-w-72"><GlassFieldLabel>Price of a MWh</GlassFieldLabel><div className="flex items-center gap-2"><GlassNumberInput value={price} onValueChange={setPrice} min={0} className="min-w-0 flex-1" /><GlassPopover><GlassPopoverTrigger className="h-10 px-4">Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work out the price"><GlassCalculator size="sm" className="w-full" defaultValue={price ?? 0} onResult={(r, s) => { log(s + '=' + r); setPrice(Math.max(0, r)) }} /></GlassPopoverContent></GlassPopover></div></GlassField><p id="earn">Today: €{Math.round((price ?? 0) * 14.6 * 24)}</p></>}
      </main>
    </div>
    <GlassSheet open={plan} onOpenChange={setPlan}><GlassSheetContent><GlassSheetTitle>Plan a visit</GlassSheetTitle><GlassSheetBody><GlassForm className="space-y-5" onSubmit={async (v: any) => { log('visit ' + JSON.stringify(v)); await wait(600); if (!sends++) throw new Error('boat'); setVisits((a) => [...a, { ...v, for: ticked }]); setTicked([]); setPlan(false); toast.success('The boat is booked') }}>
      <GlassField name="what"><GlassFieldLabel>What for</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Say what for.</GlassFieldError></GlassField>
      <GlassField name="mark"><GlassFieldLabel>Mark</GlassFieldLabel><GlassIconPicker icons={ICONS} required suggested={['route']} onValueChange={(v) => log('mark ' + v)} /><GlassFieldError match="valueMissing">Choose a mark.</GlassFieldError></GlassField>
      <GlassWheelPicker aria-label="The boat leaves"><GlassWheel aria-label="Hour" name="hour" options={Array.from({ length: 12 }, (_, i) => ({ value: i + 6, label: `${i + 6}`, disabled: i === 6 }))} value={hour} onValueChange={(h) => { log('hour ' + h); setHour(h) }} /><GlassWheel aria-label="Minute" name="min" unit="min" loop options={MIN} /></GlassWheelPicker>
      <GlassFormMessage failed="No boat is free. Try again." /><GlassFormSubmit>Book the boat</GlassFormSubmit></GlassForm></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Not now</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Empty the camera?</GlassDialogTitle><GlassDialogDescription>61 GB of film are gone.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const was = logs; setLogs((l) => l.filter((x) => x.label !== 'Camera')); toast('Camera emptied', { action: { label: 'Undo', onAction: () => setLogs(was) } }) }}>Empty it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </GlassSidebarProvider>
}
