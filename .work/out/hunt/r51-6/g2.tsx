// A ferry company: choose a pier on the map, pay, get a ticket, check in with the scanner.
import { useEffect, useRef, useState } from 'react'
import { GlassMap, type GlassMapHandle, type GlassMapTile } from '@/components/liquid-glass/glass-map'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const HARBOUR = { x: 1712674, y: 1614902 }
function town({ z, x, y, dark }: GlassMapTile) {
  const side = 256 * 2 ** (14 - z)
  const [sea, land, road] = dark ? ['#16222e', '#26282c', '#4a4e57'] : ['#a9d3ec', '#f3f1ec', '#fbd98a']
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="${x * side - HARBOUR.x} ${y * side - HARBOUR.y} ${side} ${side}"><path fill="${sea}" d="M-9e6-9e6H9e6V9e6H-9e6z"/><path fill="${land}" d="M-560-90C-520-330-260-420-20-400S480-380 580-160 520 250 300 340-180 420-380 300-600 110-560-90z"/><path d="M-540-90C-300-60-120-40 0 20S380 100 560 60" fill="none" stroke="${road}" stroke-width="13"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
type Pier = { id: string; label: string; lat: number; lng: number; price: number }
const PIERS: Pier[] = [
  { id: 'north', label: 'North Pier', lat: 38.2218, lng: -32.9983, price: 12 },
  { id: 'cafe', label: 'Harbour Café', lat: 38.1832, lng: -33.0034, price: 8 },
  { id: 'hall', label: 'Market Hall', lat: 38.1946, lng: -32.9923, price: 9 },
  { id: 'hotel', label: 'Lantern Hotel', lat: 38.2027, lng: -32.982, price: 15 },
]
type Ticket = { code: string; pier: string; used: boolean; name: string }
const say = (s: string) => ((window as any).said ??= []).push(s)
export const Two = () => <App first={[{ code: 'FERRY-1002', pier: 'North Pier', used: false, name: 'Mina' }, { code: 'FERRY-1003', pier: 'Market Hall', used: false, name: 'Ana' }]} at="tickets" />
export function App({ first = [], at = 'where' }: { first?: Ticket[]; at?: string }) {
  const map = useRef<GlassMapHandle>(null)
  const [tab, setTab] = useState<string>(at)
  const [piers, setPiers] = useState<Pier[]>([])
  const [chosen, setChosen] = useState<string | null>(null)
  const [pay, setPay] = useState(false)
  const [card, setCard] = useState<GlassCardValue | null>(null)
  const [tickets, setTickets] = useState<Ticket[]>(first)
  const [news, setNews] = useState<readonly GlassNotification[]>([{ id: 'w', title: 'Wind tonight', description: 'The last boat may be late', type: 'warning', group: 'Harbour', time: new Date(Date.now() - 3.6e6), onSelect: () => setTab('where') }])
  const [scan, setScan] = useState(false)
  const [how, setHow] = useState<string | null>(null)
  const tries = useRef(0)
  useEffect(() => { const t = setTimeout(() => setPiers(PIERS), 700); return () => clearTimeout(t) }, [])
  const pier = piers.find((p) => p.id === chosen)
  const tell = (n: Omit<GlassNotification, 'id' | 'time'>) => setNews((all) => [{ id: `n${Date.now()}${Math.random()}`, time: new Date(), ...n }, ...all])
  const check = (code: string) => {
    say('scan ' + code)
    const t = tickets.find((x) => x.code === code)
    if (!t) return void toast.error('No ticket', { description: code })
    if (t.used) return void toast.warning('Used already')
    setTickets((all) => all.map((x) => (x.code === code ? { ...x, used: true } : x))); tell({ title: 'On board', description: t.pier, type: 'success', group: 'Tickets', onSelect: () => setTab('tickets') }); toast.success('Welcome on board')
    setTimeout(() => setScan(false), 700)
  }
  return (
    <div className="min-h-screen">
      <GlassNavbar><GlassNavbarBrand href="#">Ferry</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => setScan(true)}>Check in</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto flex max-w-4xl flex-col gap-6 p-4">
        <GlassTabs aria-label="View" value={tab} onValueChange={(v) => setTab(v)} options={[{ value: 'where', label: 'Where' }, { value: 'tickets', label: 'Tickets' }, { value: 'news', label: 'News' }]} />
        {tab === 'where' && (
          <div className="flex w-full flex-col gap-4 sm:flex-row">
            <GlassListbox aria-label="Piers" options={piers.map((p) => ({ value: p.id, label: p.label, trailing: `€${p.price}` }))} value={chosen ?? ''} onValueChange={(v) => setChosen(v)} className="w-full sm:w-60" />
            <GlassMap ref={map} aria-label="Piers" tiles={town} minZoom={11} maxZoom={18} selected={chosen} onSelectedChange={(v) => { say('sel ' + v); setChosen(v) }} className="h-96 sm:flex-1" attribution="Ours"
              places={piers.map((p) => ({ ...p, detail: <span className="flex items-center gap-3">€{p.price}<GlassSoftButton size="sm" onClick={() => setPay(true)}>Buy</GlassSoftButton></span> }))}
              actions={<GlassButtonGroupItem aria-label="All piers" onClick={() => map.current?.fit()}><Glyph name="search" /></GlassButtonGroupItem>} />
          </div>
        )}
        {tab === 'tickets' && (tickets.length ? <div className="flex flex-wrap gap-4">{tickets.map((t) => (
          <GlassFlipCard key={t.code} aria-label={`Ticket to ${t.pier}`} className="h-64 w-72 p-5" toggleLabel="Show code"
            front={<div className="flex h-full flex-col justify-between"><p className="pe-8 text-[17px] font-semibold">{t.pier}</p><p>{t.name}</p><p className="opacity-70">{t.used ? 'Used' : 'Valid'}</p>{!t.used && <GlassPopconfirm title="Give it back?" tone="red" confirmLabel="Give back" onConfirm={async () => { await new Promise((d) => setTimeout(d, 400)); setTickets((all) => all.filter((x) => x.code !== t.code)); tell({ title: 'Given back', description: t.pier, group: 'Tickets' }) }}>Give back</GlassPopconfirm>}</div>}
            back={<div className="flex h-full flex-col items-center justify-center gap-2"><GlassQrCode value={t.code} className="w-36" /><p className="text-xs">{t.code}</p></div>} />
        ))}</div> : <GlassTiltCard className="flex h-48 w-full max-w-80 flex-col justify-between p-5"><GlassTiltLayer depth={40}><p className="text-xl font-semibold">No ticket yet</p></GlassTiltLayer><GlassButton onClick={() => setTab('where')}>Choose a pier</GlassButton></GlassTiltCard>)}
        {tab === 'news' && <div className="flex flex-wrap gap-6"><GlassNotificationCenter items={news} onItemsChange={(n) => { say('news ' + n.length); setNews(n) }} /><div className="w-full max-w-sm"><GlassFlowDiagram aria-label="How it goes" active={how} onActiveChange={setHow} data={[{ from: 'Choose', to: 'Pay' }, { from: 'Pay', to: 'Refused?' }, { from: 'Refused?', to: 'Pay', label: 'Yes' }, { from: 'Refused?', to: tickets.some((t) => t.used) ? 'On board' : 'Check in', label: 'No' }]} nodes={[{ id: 'Pay', description: 'By card.' }]} /></div></div>}
      </main>
      <GlassSheet open={pay} onOpenChange={setPay}>
        <GlassSheetContent><GlassSheetTitle>To {pier?.label ?? '…'}</GlassSheetTitle><GlassSheetBody>
          <GlassForm onSubmit={async ({ name }: any) => { await new Promise((d) => setTimeout(d, 700)); if (!tries.current++) return { card: 'Your bank said no. Try another card.' }; const code = `FERRY-${1000 + tries.current}`; setTickets((a) => [...a, { code, pier: pier!.label, used: false, name }]); tell({ title: 'Ticket bought', description: pier!.label, type: 'success', group: 'Tickets', onSelect: () => setTab('tickets') }); setPay(false); setCard(null); setTab('tickets'); toast.success('Paid') }}>
            <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" autoComplete="name" /><GlassFieldError match="valueMissing">Who travels?</GlassFieldError></GlassField>
            <GlassSelect name="time" label="Boat" required placeholder="Choose" options={[{ value: '9', label: '09:00' }, { value: '12', label: '12:00' }]} />
            <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required value={card} onValueChange={setCard} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
            <GlassFormMessage /><GlassFormSubmit pendingLabel="Paying" successLabel="Paid">{`Pay €${pier?.price ?? 0}`}</GlassFormSubmit>
          </GlassForm>
        </GlassSheetBody></GlassSheetContent>
      </GlassSheet>
      <GlassDialog open={scan} onOpenChange={setScan}><GlassDialogContent><GlassDialogTitle>Check in</GlassDialogTitle><GlassDialogDescription>Hold the ticket in the frame.</GlassDialogDescription><Eye codes={tickets.filter((t) => !t.used).map((t) => t.code)} onScan={check} /></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
function Eye({ codes, onScan }: { codes: string[]; onScan: (c: string) => void }) {
  const [stream, setStream] = useState<MediaStream>()
  const since = useRef(0), latest = useRef(codes); latest.current = codes
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), x = c.getContext('2d')!; const s = c.captureStream(); let i = 0; const t = setInterval(() => { x.fillStyle = `hsl(${i++ % 360} 30% 40%)`; x.fillRect(0, 0, 640, 480); x.fillStyle = '#fff'; x.fillRect(220, 140, 200, 200) }, 60); since.current = performance.now(); setStream(s); return () => { clearInterval(t); s.getTracks().forEach((k) => k.stop()) } }, [])
  if (!stream) return null
  return <GlassBarcodeScanner className="mt-4" stream={stream} detector={{ detect: async () => (performance.now() - since.current > 1200 && latest.current[0] ? [{ rawValue: latest.current[0], format: 'qr_code', boundingBox: { x: 220, y: 140, width: 200, height: 200 } }] : []) }} onScan={({ value, typed }) => onScan(value)} />
}
