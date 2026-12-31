import { useState } from 'react'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import A1 from '@/docs/demos/glass-drawing-canvas-basic'
import A2 from '@/docs/demos/glass-drawing-canvas-kept'
import A3 from '@/docs/demos/glass-drawing-canvas-over'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(JSON.stringify(a))
const line = (y: number, color: string, marker?: boolean): GlassDrawing['strokes'][number] => ({ color, marker, points: Array.from({ length: 30 }, (_, i) => [20 + i * 8, y + 10 * Math.sin(i / 3), marker ? 16 : 4]) })
const D: GlassDrawing = { width: 300, height: 200, strokes: [line(40, 'currentColor'), line(90, '#ff383c', true), line(140, '#0088ff')] }
Object.assign(W, { D, png: drawingToPng, svg: drawingToSvg })
export const Demos = () => <main className="flex flex-col items-center gap-10 p-4"><A1 /><A2 /><A3 /></main>
export const Draw = () => {
  const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x }))
  return <main className="p-4"><form id="f" onSubmit={(e) => { e.preventDefault(); log('sent') }}><GlassField name="field"><GlassFieldLabel>Mark</GlassFieldLabel><GlassDrawingCanvas key={p.k} id="k" onValueChange={(v) => { log(v && [v.width, v.height, v.strokes.length]); W.last = v; if (p.own) set((o: any) => ({ ...o, value: v })) }} onBrushChange={(b) => { log(b); if (p.ownB) set((o: any) => ({ ...o, brush: b })) }} {...{ ...p, own: undefined, ownB: undefined, k: undefined }} /><GlassFieldHint>Hint</GlassFieldHint></GlassField><button>Send</button><button type="reset">Reset</button></form><form id="g" /></main>
}
const Plan = () => <svg viewBox="0 0 400 200" className="block w-full bg-amber-100"><path d="M40 30h300v140H40z" fill="none" stroke="#333" strokeWidth="5" /></svg>
export const Pics = () => <main className="flex flex-wrap items-start justify-center gap-6 p-4">
  <GlassDrawingCanvas size="lg" defaultValue={D} defaultBrush={{ tool: 'marker', color: 'rebeccapurple', thickness: 12 }} surface="liquid" className="h-64 w-72" />
  <GlassDrawingCanvas size="sm" defaultValue={D} surface="frosted" colors={['#123456']} className="w-80" labels={{ hint: 'Zeichnen' }} />
  <GlassDrawingCanvas readOnly value={D} className="h-28 w-40" /><GlassDrawingCanvas toolbar={false} className="h-28 w-60 rounded-xl" /><GlassDrawingCanvas disabled defaultValue={D} className="h-40 w-72" />
  <GlassDrawingCanvas defaultValue={D} className="w-80"><Plan /></GlassDrawingCanvas></main>
