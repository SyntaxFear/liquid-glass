'use client'
import { useEffect, useState } from 'react'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
/** A tram's fault: what the driver does. A step is answered, and the rest of the way changes. */
export const Flow = () => {
  const [lang, setLang] = useState('en'), [n, setN] = useState(0)
  const T = (s: string) => (lang === 'en' ? s : ({ Stop: 'Halten', 'Doors shut?': 'Türen zu?', Call: 'Leitstelle rufen', Drive: 'Weiterfahren', Empty: 'Fahrgäste aussteigen lassen', Yard: 'Ins Depot' } as any)[s])
  const ids = ['Stop', 'Doors shut?', 'Call', 'Drive', 'Empty', 'Yard']
  const data = [{ from: 'Stop', to: 'Doors shut?' }, { from: 'Doors shut?', to: 'Drive', label: lang === 'en' ? 'Yes' : 'Ja' }, { from: 'Doors shut?', to: 'Call', label: lang === 'en' ? 'No' : 'Nein' }, { from: 'Doors shut?', to: 'Doors shut?', label: 'Again' }, ...(n > 0 ? [{ from: 'Call', to: 'Empty' }, { from: 'Empty', to: 'Yard' }] : []), ...(n > 1 ? [{ from: 'Lights', to: 'Wipers' }] : [])]
  return <div className="space-y-3"><div className="flex gap-2"><GlassSoftButton onClick={() => setN(n + 1)}>More</GlassSoftButton><GlassSoftButton onClick={() => setN(0)}>Less</GlassSoftButton><GlassSoftButton onClick={() => setLang(lang === 'en' ? 'de' : 'en')}>Language</GlassSoftButton></div><GlassFlowDiagram aria-label="Fault" data={data} nodes={ids.map((id) => ({ id, label: T(id), description: T(id) + '.' }))} onActiveChange={(a) => log('at ' + a)} />
    <GlassDialog><GlassDialogTrigger>In a dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Plan</GlassDialogTitle><GlassFlowDiagram aria-label="Plan" orientation="horizontal" data={data} /></GlassDialogContent></GlassDialog></div>
}
/** A tailor's shop: what goes in the parcel, the shelves change. */
const SHELF: any = { Cloth: ['Wool', 'Linen', 'Silk', 'Tweed'], Thread: ['Red', 'Blue', 'Wool'] }
export const Transfer = () => {
  const [shelf, setShelf] = useState('Cloth'), [v, setV] = useState(['Wool', 'Buttons']), [late, setLate] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLate(false), 1500); return () => clearTimeout(t) }, [])
  return <div className="max-w-xl space-y-3"><GlassSelect label="Shelf" value={shelf} onValueChange={(s: any) => setShelf(s)} options={Object.keys(SHELF).map((s) => ({ value: s, label: s }))} /><GlassTransferList aria-label="Parcel" options={late ? [] : SHELF[shelf].map((s: string) => ({ value: s, label: s }))} value={v} onValueChange={(n) => { log(n.join()); setV(n) }} filterable /><p data-testid="v">{v.join()}</p></div>
}
/** A power company's page. */
export const Charts = () => {
  const [n, setN] = useState(4), [k, setK] = useState(1), [zero, setZero] = useState(false)
  const rows = Array.from({ length: n }, (_, i) => ({ id: 'House ' + (i + 1), area: 40 + i * 12 * k, use: zero ? 0 : 900 + ((i * 7919 * k) % 2400), kind: i % 2 ? 'Heat pump' : 'Gas' }))
  return <div className="grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2"><div className="flex flex-wrap gap-2 sm:col-span-2"><GlassSoftButton onClick={() => setN(Math.max(0, n - 1))}>Fewer</GlassSoftButton><GlassSoftButton onClick={() => setN(n + 1)}>More</GlassSoftButton><GlassSoftButton onClick={() => setK(k + 1)}>Next year</GlassSoftButton><GlassSoftButton onClick={() => setZero(!zero)}>Power cut</GlassSoftButton></div>
    <GlassScatterPlot aria-label="Houses" data={rows} x="area" xLabel="Area" y="use" yLabel="Used" label="id" group="kind" onActiveChange={(a) => log('s ' + a)} />
    <GlassRadarChart aria-label="Use" data={rows} x="id" series={[{ key: 'use', label: 'kWh' }]} onActiveChange={(a) => log('r ' + a)} /></div>
}
export const Receipts = () => <div className="flex flex-wrap gap-6">
  <GlassReceipt title="Bäckerei Sonnenschein am Marktplatz Großenhain" description={<>Markt 4<br />01558 Großenhain</>} details={[{ label: 'Bestellnummer', value: 'BK-2027-000000000018382', copy: true }]} items={[{ id: 1 as any, title: 'Donaudampfschifffahrtskapitänstorte', description: 'mit Sahne, ohne Nüsse, Schrift: „Alles Gute“', price: 1234.5, quantity: 12 }, { id: 'b', title: 'Roggenbrot', price: 4.2, quantity: 1 }, { id: 'c', title: 'Zurück', price: -3.1 }]} adjustments={[{ label: 'darin MwSt.', amount: null }]} payments={[{ label: 'Anzahlung', amount: 5000 }, { label: 'Offen', amount: 9815.1 }]} currency="EUR" locale="de" labels={{ subtotal: 'Zwischensumme', total: 'Summe' }} className="w-64" />
  <GlassReceipt title="Kyoto" items={[{ id: 'a', title: 'Ramen', price: 980, quantity: 2 }]} currency="JPY" /><GlassReceipt title="Weight" items={[{ id: 'a', title: 'Cheese, 350 g', price: 24.9, quantity: 0.35 }]} /></div>
