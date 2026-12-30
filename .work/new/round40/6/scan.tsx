import { useState } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (x: unknown) => { (w().said ??= []).push(x) }
const reader = { detect: async () => (w().codes ?? []).map(([rawValue, x, y]: any) => ({ rawValue, format: 'qr_code', boundingBox: { x, y, width: 100, height: 100 } })) }
function room() { const c = document.createElement('canvas'); Object.assign(c, { width: 640, height: 480 }); const x = c.getContext('2d')!; let n = 0; const d = () => { x.fillStyle = `hsl(${n++ % 360} 30% 60%)`; x.fillRect(0, 0, 640, 480) }; d(); setInterval(d, 60); return c.captureStream(15) }
export const One = () => { const [p, set] = useState<any>({}); const [s] = useState(room); w().set = (o: any) => set((x: any) => ({ ...x, ...o })); return <div className="w-80"><GlassBarcodeScanner stream={s} detector={reader} onScan={(c) => log(c.value)} onActiveChange={(a) => log(a)} {...p} /></div> }
