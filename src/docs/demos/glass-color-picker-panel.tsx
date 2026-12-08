import { contrastRatio, parseColor } from '@ui-sdk/react/color'
import { useState } from 'react'

import { GlassColorPanel } from '@/components/liquid-glass/glass-color-picker'

/** Black or white, whichever is easier to read on the colour. */
const inkOn = (color: string) => (contrastRatio(parseColor(color)!, parseColor('#fff')!) >= 4.5 ? '#fff' : '#000')

// GlassColorPanel is the pane alone, always open. `onValueChange` runs while the drop moves, so the tag
// takes each colour on the way. With `alpha={false}` the value is always six digits.
export default function Demo() {
  const [color, setColor] = useState('#0a7a5a')
  return (
    <div className="flex w-full max-w-xl flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
      <div className="flex h-60 w-40 flex-col items-center justify-between rounded-3xl px-5 pt-5 pb-6" style={{ backgroundColor: color, color: inkOn(color) }}>
        <span aria-hidden className="size-6 rounded-full bg-[#ececee] dark:bg-[#121315]" />
        <span className="flex flex-col items-center gap-1">
          <span className="text-3xl font-semibold tracking-tight">TBS</span>
          <span className="text-sm font-medium">Tbilisi</span>
        </span>
        <span className="text-[13px] font-medium">Ines Carvalho</span>
      </div>
      <GlassColorPanel aria-label="Colour of the tag" alpha={false} value={color} onValueChange={setColor} />
    </div>
  )
}
