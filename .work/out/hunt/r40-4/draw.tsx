import { useState } from 'react'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
export const Ends = () => { const [v, set] = useState<GlassDrawing | null>(null); const [on, setOn] = useState(true); return <div className="flex flex-col gap-4 p-4">
  <button onClick={() => setOn(!on)}>toggle</button><output id="out">{v ? v.strokes.length : 'null'}</output>
  {on && <GlassDrawingCanvas id="kept" aria-label="Kept" value={v} onValueChange={set} />}
  <GlassDrawingCanvas id="free" aria-label="Free" className="max-w-md mx-auto h-60" colors={['#ff0000']} defaultBrush={{ tool: 'marker' }} />
</div> }
