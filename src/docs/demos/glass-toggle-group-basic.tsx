import { HugeiconsIcon } from '@hugeicons/react'
import { TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

// A note and its two bars. In the first any number stay down: press Bold, then Italic beside it, and
// their fills join into one shape. In the second there is one, or none: press it again to let it go.
export default function Demo() {
  const [style, setStyle] = useState(['bold'])
  const [align, setAlign] = useState<keyof typeof ALIGN | null>('left')
  const has = (name: string) => style.includes(name)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <p
        className={`w-full text-lg leading-7 text-pretty text-neutral-900 dark:text-white ${has('bold') ? 'font-semibold' : ''} ${has('italic') ? 'italic' : ''} ${has('underline') ? 'underline underline-offset-4' : ''} ${align ? ALIGN[align] : 'text-justify'}`}
      >
        Meet at the east gate at half past seven. Amara has the tickets, Joaquín brings the rope, and the bus back leaves at five.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggleGroup multiple size="lg" aria-label="Style" value={style} onValueChange={setStyle}>
          <GlassToggleGroupItem value="bold" aria-label="Bold" icon={<HugeiconsIcon icon={TextBoldIcon} />} />
          <GlassToggleGroupItem value="italic" aria-label="Italic" icon={<HugeiconsIcon icon={TextItalicIcon} />} />
          <GlassToggleGroupItem value="underline" aria-label="Underline" icon={<HugeiconsIcon icon={TextUnderlineIcon} />} />
        </GlassToggleGroup>
        <GlassToggleGroup size="lg" aria-label="Align" value={align} onValueChange={setAlign}>
          <GlassToggleGroupItem value="left" aria-label="Left" icon={<HugeiconsIcon icon={TextAlignLeftIcon} />} />
          <GlassToggleGroupItem value="center" aria-label="Centre" icon={<HugeiconsIcon icon={TextAlignCenterIcon} />} />
          <GlassToggleGroupItem value="right" aria-label="Right" icon={<HugeiconsIcon icon={TextAlignRightIcon} />} />
        </GlassToggleGroup>
      </div>
    </div>
  )
}
