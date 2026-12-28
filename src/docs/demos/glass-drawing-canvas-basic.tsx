import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { createPen, type GlassSignatureStroke } from '@/components/liquid-glass/glass-signature-ink'

/** A line along these points, as a hand would have drawn it. */
const drawn = (at: (t: number) => [number, number], width: number, even = false): GlassSignatureStroke => {
  const pen = createPen(...at(0), 0, null)
  for (let i = 1; i <= 60; i++) pen.move(...at(i / 60), i * 12, null)
  return pen.end().map(([x, y, w]) => [x, y, even ? width : (w * width) / 3.4])
}
const turn = Math.PI * 2

// A boat at sea, to go on with.
const boat: GlassDrawing = {
  width: 560,
  height: 288,
  strokes: [
    { color: '#ff8d28', points: drawn((t) => [404 + 26 * Math.cos(t * turn), 72 + 26 * Math.sin(t * turn)], 4) },
    { color: 'currentColor', points: drawn((t) => [196 + 160 * t, 176 + 34 * Math.sin(t * Math.PI)], 4) },
    { color: 'currentColor', points: drawn((t) => [356 - 160 * t, 176 - 2 * Math.sin(t * Math.PI)], 4) },
    { color: 'currentColor', points: drawn((t) => [272, 174 - 112 * t], 4) },
    { color: '#ff383c', points: drawn((t) => (t < 0.5 ? [274 + 128 * t, 66 + 176 * t] : [338 - 128 * (t - 0.5), 154 + 4 * (t - 0.5)]), 4) },
    { color: '#0088ff', marker: true, points: drawn((t) => [70 + 420 * t, 222 + 8 * Math.sin(t * turn * 3)], 16, true) },
  ],
}

// Go on with the boat: a pen, a marker one can see through, and a rubber that cuts what it touches. Undo takes
// one step back, also from Clear. With the keyboard: the arrow keys move the pen, Space puts it down.
export default function Demo() {
  return (
    <div className="w-full max-w-xl">
      <GlassDrawingCanvas aria-label="Sketch" defaultValue={boat} />
    </div>
  )
}
