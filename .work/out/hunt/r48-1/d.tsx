import { useMemo, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassHeatmapDays, GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassResizablePanels, GlassResizablePanel, GlassResizableHandle } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
const say = (...a: any[]) => ((window as any).heard ??= []).push(a.join(' '))
const walks = Array.from({ length: 365 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), value: (i * 7) % 13 }))
/** Walks: between two days, a day read with the arrows or a press opens its page, a kind of its own; then another place, another range. */
export function Walks() {
  const [range, setRange] = useState<any>(['2026-03-01', '2026-09-30']), [day, setDay] = useState<string | null>(null), [open, setOpen] = useState(false), [kind, setKind] = useState<any>('walks')
  return <div className="flex max-w-2xl flex-col gap-4"><GlassDateRangePicker value={range} onValueChange={setRange} /><div className="flex gap-2"><GlassButton onClick={() => setRange(['2026-05-01', '2026-06-30'])}>Spring</GlassButton><GlassButton onClick={() => setRange(['2026-01-01', '2026-12-31'])}>Year</GlassButton></div><GlassSelect label="Kind" value={kind} onValueChange={setKind} options={[{ value: 'walks', label: 'Walks' }, { value: 'runs', label: 'Runs' }]} />
    <GlassHeatmapDays aria-label="Days" data={kind === 'walks' ? walks : walks.filter((_, i) => i % 5 === 0)} from={range?.[0]} to={range?.[1]} missing={0} active={day} onActiveChange={(d) => { say('day', d); setDay(d) }} />
    <GlassButton disabled={!day} onClick={() => setOpen(true)}>{day ? `Open ${day}` : 'No day'}</GlassButton>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>{day ?? 'none'}</GlassDialogTitle><GlassHeatmap aria-label="By the hour" rows={['Morning', 'Evening']} columns={['1', '2', '3']} data={[[1, 2, 3], [4, null, 6]]} /></GlassDialogContent></GlassDialog></div>
}
const marks = [{ of: 'Quiet', lisbon: 8.4, porto: 6.9, faro: 5 }, { of: 'Kitchen', lisbon: 7.1, porto: 8.8, faro: 6 }, { of: 'Beds', lisbon: 9.2, porto: 7.5, faro: 8 }, { of: 'Garden', lisbon: 6.3, porto: null, faro: 9 }, { of: 'Light', lisbon: 6, porto: 7, faro: 9 }]
/** Houses against each other: the row under the pointer in the table is read in the chart and back; the second house chosen, or none; in a sheet. */
export function Houses() {
  const [other, setOther] = useState<any>('porto'), [at, setAt] = useState<any>(null), [n, setN] = useState(5)
  const chart = (h = 280) => <GlassRadarChart aria-label="Marks" data={marks.slice(0, n)} x="of" max={10} height={h} active={at} onActiveChange={(a: any) => { say('at', JSON.stringify(a)); setAt(a) }} series={[{ key: 'lisbon', label: 'Lisbon' }, ...(other === 'none' ? [] : [{ key: other, label: other }])] as any} />
  return <div className="flex max-w-2xl flex-col gap-4"><GlassSelect label="Against" value={other} onValueChange={setOther} options={['porto', 'faro', 'none'].map((value) => ({ value, label: value }))} /><GlassButton onClick={() => setN(n === 5 ? 3 : 5)}>Fewer</GlassButton>{chart()}
    <GlassDataTable aria-label="Marks" data={marks} rowId={(r: any) => r.of} columns={[{ id: 'of', header: 'Mark', cell: (r: any) => <button onFocus={() => setAt(marks.indexOf(r))} data-row>{r.of}</button> }, { id: 'l', header: 'Lisbon', accessor: 'lisbon', sortable: true }] as any} /><output data-at>{JSON.stringify(at)}</output>
    <GlassSheet><GlassSheetTrigger>Large</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Marks</GlassSheetTitle><GlassSheetBody>{chart(300)}</GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
const photo = (i: number, hue: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="hsl(${hue} 40% 80%)"/><circle cx="${200 + 120 * Math.sin((i * Math.PI) / 12)}" cy="150" r="40" fill="hsl(${hue} 70% 35%)"/><text x="20" y="40" font-size="30">${i}</text></svg>`)}`
const SETS: Record<string, string[]> = { oak: Array.from({ length: 24 }, (_, i) => photo(i, 30)), blue: Array.from({ length: 24 }, (_, i) => photo(i, 210)) }
/** A chair in a card: its colour chosen, sides by hotspots and buttons, larger in a dialog on the same angle. */
export function Chair() {
  const [colour, setColour] = useState<'oak' | 'blue'>('oak'), [angle, setAngle] = useState(0)
  const view = (auto = false) => <GlassViewer360 alt="Chair" images={SETS[colour]} ratio={4 / 3} autoPlay={auto} duration={6} value={angle} onValueChange={(a) => setAngle(a)} onValueCommit={(a) => say('commit', a)} />
  return <div className="flex max-w-md flex-col gap-4"><GlassProductCard title="Chair" price={240} currency="EUR" media={<GlassHotspots>{view(true)}{angle < 60 && <GlassHotspot x={50} y={50} label="The seat">Oak from the hills.</GlassHotspot>}</GlassHotspots>} onAdd={() => new Promise((r) => setTimeout(r, 500))} />
    <GlassTabs aria-label="Colour" value={colour} onValueChange={setColour} options={[{ value: 'oak', label: 'Oak' }, { value: 'blue', label: 'Blue' }]} /><div className="flex gap-2">{[0, 90, 180].map((a) => <GlassButton key={a} onClick={() => setAngle(a)}>{`To ${a}`}</GlassButton>)}</div><output data-angle>{angle}</output>
    <GlassDialog><GlassDialogTrigger>Larger</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Chair</GlassDialogTitle>{view()}</GlassDialogContent></GlassDialog></div>
}
/** Files in tabs over one editor each, what they say beside it, in panels; undone after coming back. */
export function Files() {
  const [files, setFiles] = useState([{ value: 'a.json', label: 'a.json', text: '{ "radius": 12 }' }, { value: 'b.json', label: 'b.json', text: '{ "name": "Pier" }' }]), [at, setAt] = useState<string | null>('a.json'), [read, setRead] = useState(false)
  const file = files.find((f) => f.value === at); const write = (text: string) => setFiles((all) => all.map((f) => (f.value === at ? { ...f, text } : f)))
  const seen = useMemo(() => { try { return { json: JSON.parse(file?.text ?? 'null'), problems: [] } } catch (e) { return { json: undefined, problems: [{ line: file!.text.split('\n').length, message: 'This is not JSON.' }] } } }, [file?.text])
  return <div className="flex w-full flex-col gap-3"><GlassBrowserTabs items={files} onItemsChange={setFiles as any} value={at} onValueChange={setAt} /><GlassButton onClick={() => setRead(!read)}>{read ? 'Write' : 'Read only'}</GlassButton>
    <GlassResizablePanels className="h-96"><GlassResizablePanel defaultSize={60}>{file ? <GlassCodeEditor key={file.value} title={file.label} lang="json" aria-label="Text" readOnly={read} value={file.text} onValueChange={write} problems={seen.problems} copy /> : 'No file'}</GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel>{seen.json !== undefined && <GlassJsonViewer data={seen.json} />}</GlassResizablePanel></GlassResizablePanels><output data-text>{file?.text}</output></div>
}
