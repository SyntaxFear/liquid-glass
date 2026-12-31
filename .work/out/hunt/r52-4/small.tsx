import { useState } from 'react'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
// A garden planner: a year of watering, press a day to write; plants by the thousand, one edited; beds on a map.
const day = (i: number) => new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10)
export function Garden() {
  const [log, setLog] = useState(() => Array.from({ length: 200 }, (_, i) => ({ date: day(i * 1.8 | 0), value: i % 6 }))), [read, setRead] = useState<any>(null), [tab, setTab] = useState('year'), [open, setOpen] = useState(false)
  const [plants, setPlants] = useState(() => Array.from({ length: 1000 }, (_, i) => ({ id: i, name: `Plant ${i + 1}`, wet: false, note: '' }))), [edit, setEdit] = useState<number | null>(null), [list] = useState(createVirtualListController), [bed, setBed] = useState<string | null>(null), [zone, setZone] = useState(true)
  const beds = [{ id: 'a', label: 'Tomatoes', lat: 41.7, lng: 44.8 }, { id: 'b', label: 'Beans', lat: 41.702, lng: 44.803 }].filter((b) => zone || b.id === 'a')
  ;(window as any).st = { read, wet: plants.filter((p) => p.wet).map((p) => p.id), bed, n: plants.length }
  return <main className="mx-auto grid max-w-3xl grid-cols-1 gap-5 p-4 text-neutral-900 dark:text-white"><GlassTabs aria-label="Garden" value={tab} onValueChange={setTab} options={[{ value: 'year', label: 'Year' }, { value: 'plants', label: 'Plants' }, { value: 'beds', label: 'Beds' }]} />
    {tab === 'year' && <><GlassHeatmapDays aria-label="Watering" data={log} from="2026-01-01" to="2026-12-31" missing={0} tone="green" onActiveChange={setRead} /><p data-read>{read ? JSON.stringify(read) : 'none'}</p><GlassSoftButton onClick={() => setLog((l) => [...l.filter((x) => x.date !== '2026-12-31'), { date: '2026-12-31', value: 12 }])}>Water today</GlassSoftButton></>}
    {tab === 'plants' && <><div className="flex gap-2"><GlassSoftButton onClick={() => setPlants((p) => [{ id: Date.now(), name: 'New plant', wet: false, note: '' }, ...p])}>Plant one</GlassSoftButton><GlassSoftButton onClick={() => list.scrollTo(500, { align: 'center' })}>To 501</GlassSoftButton></div><GlassVirtualList aria-label="Plants" controller={list} className="h-96" items={plants} itemKey={(p) => p.id}>{(p) => <GlassItem title={p.name} description={p.note || undefined} meta={p.wet ? 'Watered' : undefined} actions={<><GlassSoftButton size="sm" aria-label={`Water ${p.name}`} onClick={() => setPlants((a) => a.map((x) => (x.id === p.id ? { ...x, wet: !x.wet } : x)))}>Water</GlassSoftButton><GlassSoftButton size="sm" aria-label={`Edit ${p.name}`} onClick={() => setEdit(p.id)}>Edit</GlassSoftButton><GlassSoftButton size="sm" aria-label={`Dig out ${p.name}`} onClick={() => setPlants((a) => a.filter((x) => x.id !== p.id))}>Dig</GlassSoftButton></>} />}</GlassVirtualList></>}
    {tab === 'beds' && <><GlassMap aria-label="Beds" className="h-72" places={beds} selected={bed} onSelectedChange={setBed} /><GlassSoftButton onClick={() => setZone((z) => !z)}>{zone ? 'Clear the beans' : 'Beans again'}</GlassSoftButton><GlassGauge label="Soil" value={bed === 'a' ? 20 : bed === 'b' ? 80 : null} target={50} zones={[{ from: 0, label: 'Dry', tone: 'orange' }, { from: 40, label: 'Good', tone: 'green' }]} /></>}
    <GlassDialog open={edit !== null} onOpenChange={(o) => o || setEdit(null)}><GlassDialogContent><GlassDialogTitle>Note</GlassDialogTitle><GlassInput aria-label="Note" value={plants.find((p) => p.id === edit)?.note ?? ''} onValueChange={(v: string) => setPlants((a) => a.map((x) => (x.id === edit ? { ...x, note: v } : x)))} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main>
}
