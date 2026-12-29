import { useState } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import FieldDemo from '@/docs/demos/glass-barcode-scanner-field'
import ListDemo from '@/docs/demos/glass-barcode-scanner-list'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
const w = () => window as any
const reader: any = { detect: async () => ((window as any).codes ?? []).map((rawValue: string) => ({ rawValue, format: 'qr_code', boundingBox: { x: 200, y: 160, width: 120, height: 120 } })) }
if (typeof window !== 'undefined') {
  w().live = 0; w().asks = 0
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { enumerateDevices: async () => [], getUserMedia: async () => { w().asks++; w().live++; const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), g = c.getContext('2d')!; let n = 0; const t = setInterval(() => { g.fillStyle = `hsl(${n++ % 360} 30% 60%)`; g.fillRect(0, 0, 640, 480) }, 50); const s = c.captureStream(20); for (const k of s.getTracks()) { const stop = k.stop.bind(k); k.stop = () => { w().live--; clearInterval(t); stop() } } return s } } })
}
/** What was read is asked about in a dialog, over the scanner; then on to the next. */
export const Ask = () => { const [code, set] = useState<string | null>(null); const [all, add] = useState<string[]>([]); return <div className="max-w-md p-4"><GlassBarcodeScanner detector={reader} onScan={({ value }) => set(value)} /><output>{all.join()}</output>
  <GlassDialog open={code !== null} onOpenChange={(o) => o || set(null)}><GlassDialogContent><GlassDialogTitle>Add {code}?</GlassDialogTitle><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => add((l) => [...l, code!])}>Add</GlassDialogClose></GlassDialogContent></GlassDialog></div> }
/** The scanner in a dialog that a code shuts. */
export const Shut = () => { const [open, set] = useState(false), [v, setV] = useState(''); return <div className="p-4"><GlassInput aria-label="Code" value={v} onValueChange={setV} /><GlassDialog open={open} onOpenChange={set}><GlassDialogTrigger>Scan</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Scan</GlassDialogTitle><GlassBarcodeScanner defaultActive detector={reader} onScan={({ value }) => (setV(value), set(false))} /></GlassDialogContent></GlassDialog></div> }
/** In an accordion that is folded while it looks. */
export const Fold = () => <div className="max-w-md p-4"><GlassAccordion defaultValue={['a']}>{['a', 'b'].map((v) => <GlassAccordionItem key={v} value={v}><GlassAccordionTrigger>Part {v}</GlassAccordionTrigger><GlassAccordionContent>{v === 'a' ? <GlassBarcodeScanner detector={reader} continuous onScan={({ value }) => ((w().read ??= []).push(value))} /> : 'B'}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion></div>
export const Field = () => <GlassForm className="p-4" onSubmit={(v: any) => void (w().sent = v)}><FieldDemo /><GlassField name="n"><GlassFieldLabel>Next</GlassFieldLabel><GlassInput /></GlassField><GlassFormSubmit>Save</GlassFormSubmit></GlassForm>
export const List = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Take stock</GlassDialogTitle><ListDemo /></GlassDialogContent></GlassDialog>
