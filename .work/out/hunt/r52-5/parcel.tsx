import { useEffect, useRef, useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
type Parcel = { code: string; to: string; step: string; address: Partial<GlassAddress>; zone: string }
const START: Record<string, Parcel> = {
  WR1001: { code: 'WR1001', to: 'Ana Beridze', step: 'Sorting', address: { country: 'GE', line1: 'Rustaveli 12', city: 'Tbilisi', postalCode: '0108' }, zone: 'Asia/Tbilisi' },
  WR1002: { code: 'WR1002', to: 'Tom Reed', step: 'Door', address: { country: 'US', line1: '18 Pine St', city: 'Reno', region: 'NV', postalCode: '89501' }, zone: 'America/Los_Angeles' },
}
const WAYS = [{ from: 'Counter', to: 'Sorting' }, { from: 'Sorting', to: 'Van' }, { from: 'Van', to: 'Door' }, { from: 'Door', to: 'Handed over', label: 'At home' }, { from: 'Door', to: 'Locker', label: 'Nobody' }, { from: 'Locker', to: 'Handed over' }]
const FOUND = [{ value: 'a', label: '7 Quay Road', description: 'Bristol BS1 4QA', address: { line1: '7 Quay Road', city: 'Bristol', region: '', postalCode: 'BS1 4QA' } }, { value: 'b', label: '70 Quay Road', description: 'Leith EH6 6RA', address: async () => { await wait(500); return { line1: '70 Quay Road', city: 'Leith', region: '', postalCode: 'EH6 6RA' } } }]
/** No camera: a drawn picture; `window.cam` is the code before it. */
function useCam() {
  const [stream, set] = useState<MediaStream>()
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!; const t = setInterval(() => { x.fillStyle = '#69707a'; x.fillRect(0, 0, 960, 720); if ((window as any).cam) { x.fillStyle = '#fff'; x.fillRect(300, 280, 360, 160); x.fillStyle = '#111'; x.font = '60px sans-serif'; x.fillText((window as any).cam, 330, 380) } }, 60); set(c.captureStream()); return () => clearInterval(t) }, [])
  const detector: GlassBarcodeDetector = { detect: async () => ((window as any).cam ? [{ rawValue: (window as any).cam, format: 'code_128', boundingBox: { x: 300, y: 280, width: 360, height: 160 } }] : []) }
  return { stream, detector }
}
/** A parcel service's counter: scan or type a code, see where the parcel is, print its label, send it elsewhere, or back to who sent it. */
export function App() {
  const [news, setNews] = useToastNotifications({ from: () => ({ group: 'Counter' }) })
  const [page, setPage] = useState<'scan' | 'all'>('scan'); const [all, setAll] = useState(START)
  const [code, setCode] = useState<string | null>(null); const [busy, setBusy] = useState(false); const [read, setRead] = useState<string | null>(null)
  const [moving, setMoving] = useState(false); const [moved, setMoved] = useState<null | 'pending' | 'done'>(null); const tries = useRef(0); const back = useRef(0)
  const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })
  const cam = useCam(); const p = code ? all[code] : null
  useEffect(() => { const t = setTimeout(() => setNews((n) => [...n, { id: 's1', title: 'Van 4 is late', group: 'Vans', time: Date.now() - 4e6 }]), 900); return () => clearTimeout(t) }, [])
  const find = async (value: string) => { log('scan', value); setBusy(true); setCode(null); await wait(600); setBusy(false); if (!START[value]) { toast.error(`Nobody knows ${value}`); return } setCode(value); setRead(all[value].step) }
  const redirect = () => { setAddress(p!.address); setMoved(null); setMoving(true) }
  return <div className="flow-root min-h-dvh pb-24"><GlassToaster side="bottom" />
    <GlassNavbar><GlassNavbarBrand href="#"><b>Wren Parcels</b></GlassNavbarBrand><GlassNavbarLinks>{(['scan', 'all'] as const).map((x) => <GlassNavbarLink key={x} href={`#${x}`} current={page === x} onClick={(e) => { e.preventDefault(); setPage(x) }}>{x === 'scan' ? 'Counter' : 'All parcels'}</GlassNavbarLink>)}</GlassNavbarLinks>
      <GlassNavbarActions><GlassNotificationBell variant="plain" items={news} onItemsChange={(n) => { log('news', n.length, n.filter((x) => !x.read).length); setNews(n) }} /><GlassNavbarAction onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Night</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto grid max-w-5xl gap-6 px-4 pt-6 md:grid-cols-[20rem_1fr]">
      {page === 'scan' ? <>
        <GlassBarcodeScanner className="self-start" stream={cam.stream} detector={cam.detector} onScan={({ value }) => void find(value.trim().toUpperCase())} onActiveChange={(a) => log('cam', a)} />
        <div className="min-w-0">{busy && <p role="status">Looking for it</p>}
          {!busy && !p && <p>Hold a label before the camera, or type its code.</p>}
          {p && <GlassPanel className="flex flex-col gap-4 p-5"><h1 className="text-[17px] font-semibold">{p.code} for {p.to}</h1>
            <GlassFlowDiagram aria-label="Where it is" className="w-full" data={WAYS} nodes={WAYS.flatMap((w) => [w.from, w.to]).filter((x, i, a) => a.indexOf(x) === i).map((id) => ({ id, tone: id === p.step ? 'blue' : 'neutral', description: id === p.step ? 'It is here now' : undefined }))} active={read} onActiveChange={(s) => { log('step', s); setRead(s) }} />
            <GlassDescriptionList variant="bare"><GlassDescriptionItem label="Street">{p.address.line1}</GlassDescriptionItem><GlassDescriptionItem label="City">{p.address.city}</GlassDescriptionItem><GlassDescriptionItem label="Zone">{p.zone}</GlassDescriptionItem></GlassDescriptionList>
            <div className="flex flex-wrap gap-3"><GlassDownloadButton key={p.code} variant="soft" label="Label" filename={`${p.code}.txt`} onDownload={async ({ signal, progress }) => { log('label', p.code); for (let i = 1; i <= 8; i++) { await wait(120); if (signal.aborted) throw signal.reason; progress(i / 8) } return new Blob([p.code]) }} onDownloaded={() => log('label done')} />
              <GlassButton onClick={redirect}>Send elsewhere</GlassButton>
              <GlassHoldButton key={`h${p.code}`} variant="soft" pendingLabel="Asking the van" successLabel="On its way back" errorLabel="The van did not answer" disabled={p.step === 'Counter'} onConfirm={async () => { await wait(500); if (back.current++ === 0) throw new Error('no'); setAll((a) => ({ ...a, [p.code]: { ...a[p.code], step: 'Counter' } })); setRead('Counter'); toast.success(`${p.code} goes back`, { action: { label: 'Undo', onAction: () => setAll((a) => ({ ...a, [p.code]: { ...a[p.code], step: 'Sorting' } })) } }) }}>Hold to send back</GlassHoldButton></div>
          </GlassPanel>}</div></>
      : <><GlassSelect className="w-full" label="Where" defaultValue="any" options={[{ value: 'any', label: 'Anywhere' }]} /><ul className="flex flex-col gap-2">{Object.values(all).map((x) => <li key={x.code} className="flex items-center gap-3"><GlassButton onClick={() => { setCode(x.code); setRead(x.step); setPage('scan') }}>{x.code}</GlassButton><span>{x.to}, {x.address.city}, {x.step}</span></li>)}</ul></>}
      <p data-s="" className="text-xs break-all md:col-span-2">{JSON.stringify({ page, code, busy, read, moving, moved, step: p?.step, city: p?.address.city, zone: p?.zone, unread: news.filter((n) => !n.read).length, news: news.length })}</p>
    </main>
    <GlassSheet side="right" open={moving} onOpenChange={setMoving}><GlassSheetContent><GlassSheetTitle>{moved ? 'Sent elsewhere' : 'Send elsewhere'}</GlassSheetTitle>
      {moved ? <GlassSheetBody><GlassResultPage size="md" autoFocus kind={moved} title={moved === 'done' ? 'It has a new address' : 'Telling the van'} details={<GlassDescriptionList variant="bare"><GlassDescriptionItem label="Street">{address.line1}</GlassDescriptionItem><GlassDescriptionItem label="City">{address.city}</GlassDescriptionItem></GlassDescriptionList>} actions={<GlassResultPageAction onClick={() => setMoving(false)}>Done</GlassResultPageAction>}>It takes a day more.</GlassResultPage></GlassSheetBody>
      : <GlassForm className="flex min-h-0 flex-1 flex-col" onSubmit={async (v: any) => { log('send', v); await wait(500); if (tries.current++ === 0) return { 'to.postalCode': 'We do not drive there.' }; const z = v.zone; setMoved('pending'); setTimeout(() => { setMoved('done'); setAll((a) => ({ ...a, [code!]: { ...a[code!], address, zone: z } })); toast.success(`${code} has a new address`) }, 900) }}>
        <GlassSheetBody><GlassAddressInput legend="New address" name="to" required value={address} onValueChange={(a, { option }) => { log('addr', a.country, a.line1, a.city, a.region, a.postalCode, option?.value); setAddress(a) }} loadOptions={async (q, signal, country) => { log('ask', q, country); await wait(300); if (signal.aborted) throw signal.reason; if (/fail/i.test(q)) throw new Error('down'); return FOUND.filter((f) => f.label.toLowerCase().includes(q.toLowerCase())) }} />
          <GlassField name="zone" className="mt-5"><GlassFieldLabel>Their time zone</GlassFieldLabel><GlassTimeZonePicker required className="w-full" defaultValue={p?.zone} onValueChange={(z) => log('zone', z)} /><GlassFieldError match="valueMissing">Say when they are at home.</GlassFieldError></GlassField><GlassFormMessage /></GlassSheetBody>
        <GlassSheetFooter><GlassFormSubmit pendingLabel="Sending" successLabel="Sent">Send there</GlassFormSubmit></GlassSheetFooter></GlassForm>}
    </GlassSheetContent></GlassSheet>
  </div>
}
