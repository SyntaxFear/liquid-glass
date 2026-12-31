import { useEffect, useRef, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import A1 from '@/docs/demos/glass-booking-slots-basic'
import A2 from '@/docs/demos/glass-booking-slots-form'
import B1 from '@/docs/demos/glass-barcode-scanner-basic'
import B2 from '@/docs/demos/glass-barcode-scanner-list'
import B3 from '@/docs/demos/glass-barcode-scanner-field'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(JSON.stringify(a))
const useP = () => { const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x })); return p }
const slots = ['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }, '2026-10-16T14:15', '2026-10-16T18:45', '2026-10-20T08:00', { value: '2026-11-03T11:00', label: 'With Ana' }]
export const Demos = () => <main className="flex flex-col items-center gap-8 p-4"><A1 /><A2 /></main>
export const Demos2 = () => <main className="flex flex-col items-center gap-8 p-4"><B1 /><B2 /><B3 /></main>
export const Book = () => { const p = useP(); const ref = useRef<HTMLDivElement>(null); W.ref = ref; return <main className="p-4"><form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}><GlassField name="slot"><GlassFieldLabel>Visit</GlassFieldLabel><GlassBookingSlots key={p.k} id="k" ref={ref} slots={slots} today="2026-10-10" onValueChange={(v) => log(v)} {...p} /><GlassFieldError /></GlassField><button>Send</button><button type="reset">Reset</button></form></main> }
export const Fetch = () => { const [all, setAll] = useState<string[]>([]); const [load, setLoad] = useState(true); const get = (m: string) => { setLoad(true); setTimeout(() => { setAll((a) => [...a, ...[5, 6, 9].map((d) => `${m}-0${d}T10:00`)]); setLoad(false) }, 600) }; useEffect(() => { const t = setTimeout(() => { setAll(['2026-10-15T10:00']); setLoad(false) }, 600); return () => clearTimeout(t) }, [])
  return <main className="p-4"><GlassBookingSlots id="k" aria-label="F" slots={all} loading={load} onMonthChange={(m) => { log(m); get(m) }} min="2026-10-01" max="2027-01-31" today="2026-10-10" /></main> }
export const Scan = () => { const p = useP(); const [stream, setS] = useState<MediaStream>(); useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }); const x = c.getContext('2d')!; const t = setInterval(() => { x.fillStyle = '#' + Math.floor(Math.random() * 999).toString().padStart(3, '0'); x.fillRect(0, 0, 640, 480) }, 60); setS(c.captureStream()); return () => clearInterval(t) }, [])
  const det = { detect: async () => (W.codes ?? []).map((v: string) => ({ rawValue: v, format: 'ean_13', boundingBox: { x: 200, y: 200, width: 200, height: 90 } })) }
  return <main className="max-w-md p-4"><form onSubmit={(e) => { e.preventDefault(); log('FORM') }}><GlassBarcodeScanner key={p.k} id="k" stream={p.cam ? undefined : stream} detector={p.nodet ? undefined : det} onScan={(c) => log(c)} onActiveChange={(a) => log('active', a)} onProblem={(x) => log('problem', x)} {...p.own} /></form></main> }
