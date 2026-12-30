import { useCallback, useEffect, useState } from 'react'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarActions, GlassNavbarAction } from '@/components/liquid-glass/glass-navbar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'

const W = (typeof window === 'undefined' ? {} : window) as any
type Data = { files: { label: string; value: number }[]; marks: Record<string, string | number | null>[]; steps: { label: string; value: number | null }[]; houses: { id: number; name: string; km: number; price: number; place: string }[] }
const make = (k: number): Data => ({
  files: [['Photos', 41.2], ['Videos', 31.8], ['Apps', 22.6], ['Music', 6.1], ['Mail', 0.3], ['Backups', 9], ['Notes', 0.01], ['Books', 2.2]].map(([label, v], i) => ({ label: String(label), value: Number(v) * 1e9 * (1 + ((i + k) % 3) / 5) })),
  marks: ['Quiet', 'Kitchen', 'Beds', 'Garden', 'Getting there', 'Price'].map((of, i) => ({ of, lisbon: 4 + ((i * 7 + k) % 6), porto: i === 3 && k === 1 ? null : 5 + ((i * 3 + k) % 5) })),
  steps: [['Opened the page', 12400], ['Picked dates', 5180], ['Entered a card', 2100], ['Booked', 1240]].map(([label, v], i) => ({ label: String(label), value: Math.round(Number(v) * (1 - k * i * 0.07)) })),
  houses: Array.from({ length: 24 + k * 4 }, (_, i) => ({ id: i, name: `House ${i + 1}`, km: Math.round((0.3 + 9 * ((i * 0.618 + k * 0.1) % 1)) * 10) / 10, price: 60 + ((i * 37 + k * 11) % 150), place: ['By the water', 'In town', 'In the hills'][i % 3] })),
})
const EMPTY: Data = { files: [], marks: [], steps: [], houses: [] }
const fetchData = async (range: string) => {
  await new Promise((r) => setTimeout(r, W.wait ?? 700))
  if (W.next === 'error') { W.next = null; throw new Error('500') }
  if (range === 'year') return EMPTY
  return make(['week', 'month'].indexOf(range))
}

export function Board() {
  const [range, setRange] = useState('week')
  const [place, setPlace] = useState<string | null>('all')
  const [data, setData] = useState<Data>(EMPTY)
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading')
  const [open, setOpen] = useState<number | null>(null)
  const [step, setStep] = useState<number | null>(null)
  const load = useCallback(async () => {
    setState('loading')
    try { setData(await fetchData(range)); setState('ok') } catch { setState('error') }
  }, [range])
  useEffect(() => void load(), [load])
  const houses = data.houses.filter((h) => place === 'all' || h.place === place)
  const files = data.files.filter((f) => !(W.gone ?? []).includes(f.label))
  const [, again] = useState(0)
  return (
    <>
      <GlassNavbar className="sticky top-3 z-30">
        <GlassNavbarBrand href="#">Casa</GlassNavbarBrand>
        <GlassNavbarActions><GlassNavbarAction onClick={load}>Refresh</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto flex max-w-6xl flex-col gap-4 p-4 pt-8" aria-busy={state === 'loading'}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">Overview</h1>
          <GlassTabs aria-label="Range" value={range} onValueChange={setRange} options={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} />
        </div>
        {state === 'error' && <GlassAlert tone="red" title="Could not load" actions={<GlassAlertAction onClick={load}>Try again</GlassAlertAction>}>The server did not answer.</GlassAlert>}
        <GlassSpotlightGroup className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${state === 'loading' ? 'opacity-60' : ''}`}>
          <GlassSpotlightCard className="p-5" data-c="storage">
            <h2 className="mb-3 font-semibold">Files</h2>
            <GlassStorageMeter label="Team disk" max={128e9} data={files} className="max-w-none" />
            <GlassSoftButton className="mt-3" onClick={() => { W.gone = ['Videos']; again((n) => n + 1) }}>Delete videos</GlassSoftButton>
          </GlassSpotlightCard>
          <GlassSpotlightCard className="p-5" data-c="radar">
            <h2 className="mb-3 font-semibold">What guests say</h2>
            <GlassRadarChart aria-label="Marks" data={data.marks} x="of" series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]} max={10} />
          </GlassSpotlightCard>
          <GlassSpotlightCard className="p-5" data-c="funnel">
            <h2 className="mb-3 font-semibold">Bookings {step !== null && <span data-step="">{data.steps[step]?.label}</span>}</h2>
            <GlassFunnelChart aria-label="From a visit to a booking" data={data.steps} active={step} onActiveChange={setStep} />
          </GlassSpotlightCard>
          <GlassSpotlightCard className="p-5" data-c="scatter">
            <div className="mb-3 flex items-center justify-between gap-3"><h2 className="font-semibold">Houses</h2>
              <GlassSelect label="Place" value={place} onValueChange={setPlace} options={[{ value: 'all', label: 'All places' }, { value: 'In town', label: 'In town' }, { value: 'By the water', label: 'By the water' }, { value: 'nowhere', label: 'Nowhere' }]} /></div>
            <GlassScatterPlot aria-label="Houses" data={houses} x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" active={open} onActiveChange={setOpen} />
          </GlassSpotlightCard>
        </GlassSpotlightGroup>
        <GlassTable aria-label="Houses">
          <GlassTableHeader><GlassTableRow><GlassTableHead>House</GlassTableHead><GlassTableHead>Price</GlassTableHead><GlassTableHead>Disk</GlassTableHead></GlassTableRow></GlassTableHeader>
          <GlassTableBody>{houses.slice(0, 5).map((h, i) => <GlassTableRow key={h.id} onMouseEnter={() => setOpen(i)}><GlassTableCell>{h.name}</GlassTableCell><GlassTableCell>{h.price}</GlassTableCell><GlassTableCell><GlassStorageMeter aria-label={h.name} max={200} data={[{ label: 'Used', value: h.price }]} format={(n) => `${n} MB`} legend={false} tube={false} size="sm" className="w-40" /></GlassTableCell></GlassTableRow>)}</GlassTableBody>
        </GlassTable>
        <GlassDialog>
          <GlassDialogTrigger asChild><GlassButton className="self-start">Details</GlassButton></GlassDialogTrigger>
          <GlassDialogContent><GlassDialogTitle>Details</GlassDialogTitle>
            <GlassFunnelChart aria-label="Bookings in detail" data={data.steps} active={step} onActiveChange={setStep} />
            <GlassStorageMeter label="Team disk" max={128e9} data={files} />
          </GlassDialogContent>
        </GlassDialog>
        <GlassAccordion><GlassAccordionItem value="a"><GlassAccordionTrigger>More charts</GlassAccordionTrigger><GlassAccordionContent>
          <GlassRadarChart aria-label="Marks again" data={data.marks} x="of" series={[{ key: 'lisbon', label: 'Lisbon' }]} /></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
      </main>
    </>
  )
}
