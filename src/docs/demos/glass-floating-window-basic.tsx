import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

const colours = ['#0a84ff', '#30d158', '#ffd60a', '#ff9f0a', '#ff375f', '#bf5af2']

// An editor in a frame, with its inspector over the canvas. Drag it by its title bar and let go: it
// glides on and stops at the edge. Pull a side to size it; the minus folds it into a pill in its corner,
// and a press on the pill opens it again. The canvas stays in use all the while. (`inline` keeps the
// window in this frame; without it, it floats over the whole page.)
export default function Demo() {
  const [colour, setColour] = useState(colours[0])
  const [size, setSize] = useState(56)
  const [corner, setCorner] = useState(24)
  return (
    <div className="relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[28px] bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white">
      <div aria-hidden className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-3 p-5 opacity-90">
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#ff6b3d]" />
        <span className="col-span-4 rounded-2xl bg-[#ffd60a]" />
        <span className="col-span-3 rounded-2xl bg-[#64d2ff]" />
        <span className="row-span-3 rounded-2xl bg-[#ff375f]" />
        <span className="col-span-3 row-span-2 rounded-2xl bg-[#30d158]" />
        <span className="col-span-2 row-span-2 rounded-2xl bg-[#bf5af2]" />
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <span className="shadow-lg transition-[border-radius] duration-150" style={{ width: `${size * 3}px`, height: `${size * 2}px`, background: colour, borderRadius: corner }} />
      </div>
      <GlassFloatingWindow inline title="Shape" corner="top-end" width={260}>
        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Colour" className="flex justify-between">
            {colours.map((one) => (
              <button
                key={one}
                type="button"
                aria-label={one}
                aria-pressed={one === colour}
                onClick={() => setColour(one)}
                className="size-7 cursor-pointer rounded-full outline-2 outline-offset-2 outline-transparent outline-solid focus-visible:outline-[#3291FF] aria-pressed:outline-current"
                style={{ background: one }}
              />
            ))}
          </div>
          <RangeSlider label="Size" value={size} onChange={setSize} min={24} max={100} size="sm" />
          <RangeSlider label="Corners" value={corner} onChange={setCorner} max={64} size="sm" />
        </div>
      </GlassFloatingWindow>
    </div>
  )
}
