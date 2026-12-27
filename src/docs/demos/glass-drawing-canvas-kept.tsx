import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDrawingCanvas, drawingToPng, drawingToSvg, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'

/** Hands the browser a file to save. */
const save = (name: string, address: string) => Object.assign(document.createElement('a'), { download: name, href: address }).click()

const wave = (y: number, color: string): GlassDrawing['strokes'][number] => ({ color, points: Array.from({ length: 41 }, (_, i) => [60 + i * 8, y + 18 * Math.sin(i / 3.2), 3 + 1.5 * Math.cos(i / 1.6)]) })

// What you get is data, not a picture: draw on the large sheet and the small one shows the same, all of it. PNG and
// SVG are made from it when you ask, as large as the sheet, and what was drawn in the page's ink is black in them.
export default function Demo() {
  const [drawing, setDrawing] = useState<GlassDrawing | null>({ width: 440, height: 240, strokes: [wave(80, 'currentColor'), wave(120, '#0088ff'), wave(160, '#34c759')] })
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <GlassDrawingCanvas aria-label="Drawing" value={drawing} onValueChange={setDrawing} className="h-72" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <GlassDrawingCanvas readOnly aria-label="The same, small" value={drawing} className="h-28 w-48" />
        <div className="flex gap-2">
          <GlassButton disabled={!drawing} onClick={() => save('drawing.png', drawingToPng(drawing, { background: '#ffffff' }))}>
            PNG
          </GlassButton>
          <GlassButton disabled={!drawing} onClick={() => save('drawing.svg', `data:image/svg+xml,${encodeURIComponent(drawingToSvg(drawing))}`)}>
            SVG
          </GlassButton>
        </div>
      </div>
    </div>
  )
}
