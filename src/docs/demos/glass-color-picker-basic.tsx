import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const swatches = [
  { value: '#ff383c', label: 'Red' },
  { value: '#ff8d28', label: 'Orange' },
  { value: '#ffcc00', label: 'Yellow' },
  { value: '#34c759', label: 'Green' },
  { value: '#00c3d0', label: 'Teal' },
  { value: '#0088ff', label: 'Blue' },
  { value: '#6155f5', label: 'Indigo' },
  { value: '#ff2d55', label: 'Pink' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the button: the pane swells out of it. Drag the drop over the colours: it is clear glass, and
// shows the one under it larger. The button at the end of the field writes the same colour as hex, rgb or
// hsl. Behind it, only the Press demo's fine grid on the page's own colour, centred on the button: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="flex h-[31rem] w-full max-w-xl justify-center pt-20">
      <div className="relative isolate h-fit w-68 max-w-full">
        <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassField name="color">
          <GlassFieldLabel>Colour of the label</GlassFieldLabel>
          <GlassColorPicker size="lg" defaultValue="#6155f5" swatches={swatches} className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
