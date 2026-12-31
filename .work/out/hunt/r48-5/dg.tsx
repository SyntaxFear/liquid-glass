import { useMemo, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassMultiSelect as MS } from '@/components/liquid-glass/glass-multi-select'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const CITY = ['Tbilisi', 'Batumi', 'Mestia', 'Kutaisi', 'Telavi', 'Gori'].map((city, i) => ({ city, nights: 1 + ((i * 7) % 5), stars: 3 + ((i * 3) % 5) / 3 }))
/** A report: three drawings in tabs, a right press on each with what can be done, a table under the dots whose row is the reading, cities left out, each as a file. */
export function Report() {
  const [tab, setTab] = useState<'dots' | 'steps' | 'words'>('dots'); const [out, setOut] = useState<string[]>([]); const [at, setAt] = useState<number | null>(null); const [goal, setGoal] = useState<number | null>(100); const data = CITY.filter((c) => !out.includes(c.city)); const [mode, setMode] = useState<'chart' | 'table'>('chart')
  const steps = [{ label: 'Asked', value: goal ?? 0 }, { label: 'Answered', value: 60 }, { label: 'Came', value: 41 }]
  const csv = (n: string) => async ({ signal, progress }: any) => { for (let i = 1; i < 6; i++) { await wait(100); signal.throwIfAborted(); progress(i / 6) } if (n === 'words') throw new Error('no'); return new Blob([n]) }
  return <GlassPanel className="flex w-full max-w-2xl flex-col gap-4 p-4"><GlassToaster /><div className="flex flex-wrap items-center gap-3"><GlassTabs aria-label="Drawing" value={tab} onValueChange={(t) => { setTab(t); setAt(null) }} options={[{ value: 'dots', label: 'Stays' }, { value: 'steps', label: 'Party' }, { value: 'words', label: 'Words' }]} />
    <GlassTooltip><GlassTooltipTrigger asChild><GlassDownloadButton variant="soft" filename={`${tab}.csv`} label="Export" onDownload={csv(tab)} onDownloaded={() => log('done', tab)} onDownloadError={() => log('failed', tab)} /></GlassTooltipTrigger><GlassTooltipContent>As a table of numbers</GlassTooltipContent></GlassTooltip></div>
    <GlassContextMenu><GlassContextMenuTrigger>{tab === 'dots' ? (mode === 'chart' ? <GlassScatterPlot aria-label="Stays" data={data} x="nights" y="stars" label="city" active={at} onActiveChange={(i) => { log('at', i); setAt(i) }} /> : <p>As words</p>) : tab === 'steps' ? <GlassFunnelChart aria-label="Party" data={steps} onActiveChange={(i) => log('step', i)} /> : <GlassWordCloud aria-label="Words" data={data.map((c) => ({ label: c.city, value: c.nights }))} onActiveChange={(i) => log('word', i)} />}</GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => { log('copy', at); toast('Copied') }}>Copy the picture</GlassMenuItem><GlassMenuItem onSelect={() => setMode(mode === 'chart' ? 'table' : 'chart')}>Other way</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
    {tab === 'steps' && <GlassPopover><GlassPopoverTrigger>Goal</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>How many were asked</GlassPopoverTitle><GlassNumberInput aria-label="Asked" value={goal} onValueChange={setGoal} min={0} max={500} step={50} /></GlassPopoverContent></GlassPopover>}
    <MS aria-label="Without" options={CITY.map((c) => ({ value: c.city, label: c.city }))} value={out} onValueChange={setOut} placeholder="Leave out" />
    {tab === 'dots' && <ul>{data.map((c, i) => <li key={c.city}><button className={at === i ? 'font-bold' : ''} data-row={c.city} onClick={() => setAt(at === i ? null : i)}>{c.city}</button></li>)}</ul>}</GlassPanel>
}
/** Files of a table, ticked: one button for all of them in the bar that comes, one a row. */
export function Files() {
  const [files, setFiles] = useState(['Map.pdf', 'Trip.csv', 'Song.mp3', 'Plan.dwg'].map((name) => ({ id: name, name }))); const [ticked, setTicked] = useState<string[]>([]); const [tries, setTries] = useState(0)
  const get = (n: string) => async ({ signal, progress }: any) => { for (let i = 1; i < 6; i++) { await wait(100); if (signal.aborted) { log('stopped', n); throw new Error('stop') } progress(i / 6) } if (n === 'Song.mp3' && !tries) { setTries(1); throw new Error('lost') } log('got', n) }
  return <div className="w-full max-w-lg p-3"><GlassDataTable aria-label="Files" data={files} rowId={(f: any) => f.id} selectable selected={ticked} onSelectedChange={setTicked as any} columns={[{ accessor: 'name', header: 'Name', sortable: true }, { id: 'get', header: 'Get', cell: (f: any) => <GlassDownloadButton variant="soft" size="sm" iconOnly label={`Download ${f.name}`} onDownload={get(f.name)} /> } as any]} />
    <GlassActionBar count={ticked.length} onClear={() => setTicked([])}><GlassDownloadButton variant="soft" label="Download" resetAfter={600} filename={ticked.join()} onDownload={get(ticked.join('+'))} onDownloaded={() => setTicked([])} /></GlassActionBar><button onClick={() => setFiles(files.slice(1))}>first away</button></div>
}
const inZone = (iso: string, zone: string) => { const f = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso)).map((p) => [p.type, p.value])); return `${f.year}-${f.month}-${f.day}T${f.hour}:${f.minute}` }
const FREE = Array.from({ length: 12 }, (_, i) => ['08:00', '13:00', '21:30'].map((t) => `2027-03-${String(10 + i * 2).padStart(2, '0')}T${t}:00Z`)).flat().filter((d) => d < '2027-03-32')
/** A call booked from another place: the zone writes the times anew, the chosen one stays the same moment; in steps, back and forth. */
export function Call() {
  const [zone, setZone] = useState<string | null>('Europe/Berlin'); const [at, setAt] = useState<string | null>(null); const [step, setStep] = useState(0); const slots = useMemo(() => FREE.map((d) => inZone(d, zone ?? 'UTC')), [zone])
  return <GlassPanel className="flex w-full max-w-xl flex-col gap-4 p-4">{step === 0 ? <><GlassTimeZonePicker aria-label="Your time zone" date="2027-03-20" value={zone} onValueChange={(z) => { log('zone', z); setZone(z) }} suggested={['Europe/Berlin', 'Asia/Tokyo']} className="w-full" />
    <GlassBookingSlots aria-label="Call" today="2027-03-01" slots={slots} value={at && inZone(at, zone ?? 'UTC')} onValueChange={(s) => { log('slot', s); setAt(FREE[slots.indexOf(s)]) }}>Times in {zone}</GlassBookingSlots><GlassButton disabled={!at || !zone} onClick={() => setStep(1)}>Next</GlassButton></> : <><p data-sum="">{at} {zone}</p><GlassButton onClick={() => setStep(0)}>Back</GlassButton></>}<p data-at="">{at}</p></GlassPanel>
}
