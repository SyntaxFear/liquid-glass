import { useState } from 'react'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
export { default as Kept } from '@/docs/demos/glass-drawing-canvas-kept'
export { default as Over } from '@/docs/demos/glass-drawing-canvas-over'
export { default as Basic } from '@/docs/demos/glass-drawing-canvas-basic'
const w = window as any; w.png = drawingToPng; w.svg = drawingToSvg
export function Plain() { return <form className="w-[440px]" onSubmit={(e) => { e.preventDefault(); w.sent = Object.fromEntries(new FormData(e.currentTarget)) }}><GlassDrawingCanvas name="sketch" aria-label="Sketch" required onValueChange={(v) => { w.v = v; w.n = (w.n ?? 0) + 1 }} onBrushChange={(b) => { w.b = b }} /><button>go</button><button type="reset">re</button></form> }
export function Mine() { const [d, set] = useState<GlassDrawing | null>(null); w.set = set; w.d = d; return <div className="w-[440px]"><GlassDrawingCanvas value={d} onValueChange={set} /></div> }
export function Bare() { return <div className="w-[440px]"><GlassDrawingCanvas toolbar={false} brush={{ tool: 'marker', color: '#ff0000', thickness: 6 }} onValueChange={(v) => { w.v = v }} className="h-40 w-60" id="q" data-z="" style={{ marginTop: 5 }} />
  <GlassDrawingCanvas size="lg" colors={[{ value: '#123456', label: 'Navy' }]} labels={{ undo: 'Zurück' }} defaultBrush={{ thickness: 9 }} onBrushChange={(b) => { w.b = b }} />
  <GlassDrawingCanvas readOnly aria-label="Ro" defaultValue={{ width: 100, height: 100, strokes: [{ color: 'currentColor', points: [[1, 1, 4], [90, 90, 4]] }] }} name="ro" />
  <GlassDrawingCanvas disabled size="sm" /><GlassDrawingCanvas aria-label="Photo" onValueChange={(v) => { w.p = v }}><div style={{ height: 100, background: '#ddd' }} /></GlassDrawingCanvas></div> }
