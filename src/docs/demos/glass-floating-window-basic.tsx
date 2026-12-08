import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { FOCUS, Glyph, PRESS } from '@/components/liquid-glass/glass-parts'

const colours = [
  { name: 'Blue', value: '#0a84ff' },
  { name: 'Green', value: '#30d158' },
  { name: 'Yellow', value: '#ffd60a' },
  { name: 'Orange', value: '#ff9f0a' },
  { name: 'Red', value: '#ff375f' },
  { name: 'Purple', value: '#bf5af2' },
]

// An editor in a frame, with its inspector over the canvas. Drag it by its title bar and let go: it
// glides on and stops at the edge. Pull a side to size it; the minus folds it into a pill in its corner,
// and a press on the pill opens it again. The canvas stays in use all the while. (`inline` keeps the
// window in this frame; without it, it floats over the whole page.)
export default function Demo() {
  const [colour, setColour] = useState(colours[0].value)
  const [size, setSize] = useState(56)
  const [corner, setCorner] = useState(24)
  return (
    // A page: the canvas the window floats over.
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div aria-hidden className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-3 p-5">
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#ff6b3d]" />
        <span className="col-span-4 rounded-2xl bg-[#ffd60a]" />
        <span className="col-span-3 rounded-2xl bg-[#64d2ff]" />
        <span className="row-span-3 rounded-2xl bg-[#ff375f]" />
        <span className="col-span-3 row-span-2 rounded-2xl bg-[#30d158]" />
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#bf5af2]" />
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <span className="transition-[border-radius] duration-150" style={{ width: `${size * 3}px`, height: `${size * 2}px`, background: colour, borderRadius: corner }} />
      </div>
      <GlassFloatingWindow inline title="Shape" corner="top-end" width={260}>
        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Colour" className="flex justify-between">
            {/* A swatch is its own colour, with a check on the one that is taken, as Color Picker's. */}
            {colours.map(({ name, value }) => (
              <button key={value} type="button" aria-label={name} aria-pressed={value === colour} onClick={() => setColour(value)} className={`grid size-7 cursor-pointer place-items-center rounded-full text-black forced-color-adjust-none ${PRESS} ${FOCUS}`} style={{ background: value }}>
                {value === colour && <Glyph name="check" />}
              </button>
            ))}
          </div>
          <RangeSlider label="Size" value={size} onChange={setSize} min={24} max={100} size="sm" />
          <RangeSlider label="Corners" value={corner} onChange={setCorner} max={64} size="sm" />
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
