import { HugeiconsIcon } from '@hugeicons/react'
import { Image01Icon, Link01Icon, Redo03Icon, TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBoldIcon, TextItalicIcon, TextUnderlineIcon, Undo03Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const styles = [
  { value: 'title', label: 'Title' },
  { value: 'heading', label: 'Heading' },
  { value: 'body', label: 'Body' },
] as const
const SIZE = { title: 'text-[22px] leading-7 tracking-tight', heading: 'text-lg leading-6', body: 'text-[15px] leading-6' }
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' }

type Look = { style: keyof typeof SIZE; bold: boolean; italic: boolean; underline: boolean; align: keyof typeof ALIGN }

const lines = [
  'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.',
  'Amara has the tickets, Joaquín brings the coffee, and the flat on Rustaveli Street has room for five.',
  'On Friday we walk up to the fort. It is an hour each way and there is no shade after ten, so we start early.',
  'The market is on the way back. Aiko wants the sour plums; everybody else wants the bread.',
]

// The bar floats over the page it writes in, and the lines go by under its glass. Change the first
// paragraph: its style, its weight, its side. Undo takes the last change back. Rest the pointer on a
// tool for its name and its keys. On a phone what does not fit is behind the three dots.
export default function Demo() {
  const [past, setPast] = useState<Look[]>([])
  const [next, setNext] = useState<Look[]>([])
  const [look, setLook] = useState<Look>({ style: 'body', bold: true, italic: false, underline: false, align: 'left' })
  const change = (part: Partial<Look>) => {
    setPast([...past, look])
    setNext([])
    setLook({ ...look, ...part })
  }
  const undo = () => {
    setNext([look, ...next])
    setLook(past[past.length - 1])
    setPast(past.slice(0, -1))
  }
  const redo = () => {
    setPast([...past, look])
    setLook(next[0])
    setNext(next.slice(1))
  }
  // A page, whose lines go by under the bar
  return (
    <div className="relative h-72 w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div tabIndex={0} role="region" aria-label="Note" className={`h-full space-y-4 overflow-y-auto px-6 pt-6 pb-24 text-[15px] leading-6 text-pretty rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`}>
        <p className={`${SIZE[look.style]} ${ALIGN[look.align]} ${look.bold ? 'font-semibold' : ''} ${look.italic ? 'italic' : ''} ${look.underline ? 'underline underline-offset-4' : ''}`}>{lines[0]}</p>
        {lines.slice(1).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <GlassScrollBar />
      <GlassToolbar aria-label="Text" slack={{ y: 64 }} className="absolute inset-x-4 bottom-4 w-auto justify-items-center">
        <GlassToolbarGroup label="History">
          <GlassToolbarButton label="Undo" icon={<HugeiconsIcon icon={Undo03Icon} />} shortcut="mod+z" disabled={!past.length} onSelect={undo} />
          <GlassToolbarButton label="Redo" icon={<HugeiconsIcon icon={Redo03Icon} />} shortcut="mod+shift+z" disabled={!next.length} onSelect={redo} />
        </GlassToolbarGroup>
        <GlassToolbarSelect priority={2} label="Style" options={styles} value={look.style} onValueChange={(style) => change({ style })} />
        <GlassToolbarGroup priority={3} label="Letters">
          <GlassToolbarToggle label="Bold" icon={<HugeiconsIcon icon={TextBoldIcon} />} shortcut="mod+b" pressed={look.bold} onPressedChange={(bold) => change({ bold })} />
          <GlassToolbarToggle label="Italic" icon={<HugeiconsIcon icon={TextItalicIcon} />} shortcut="mod+i" pressed={look.italic} onPressedChange={(italic) => change({ italic })} />
          <GlassToolbarToggle label="Underline" icon={<HugeiconsIcon icon={TextUnderlineIcon} />} shortcut="mod+u" pressed={look.underline} onPressedChange={(underline) => change({ underline })} />
        </GlassToolbarGroup>
        <GlassToolbarToggleGroup priority={1} label="Align" deselectable={false} value={look.align} onValueChange={(align) => align && change({ align })}>
          <GlassToolbarToggle value="left" label="Left" icon={<HugeiconsIcon icon={TextAlignLeftIcon} />} />
          <GlassToolbarToggle value="center" label="Centre" icon={<HugeiconsIcon icon={TextAlignCenterIcon} />} />
          <GlassToolbarToggle value="right" label="Right" icon={<HugeiconsIcon icon={TextAlignRightIcon} />} />
        </GlassToolbarToggleGroup>
        <GlassToolbarGroup label="Insert">
          <GlassToolbarButton label="Link" icon={<HugeiconsIcon icon={Link01Icon} />} shortcut="mod+k" />
          <GlassToolbarButton label="Picture" icon={<HugeiconsIcon icon={Image01Icon} />} />
        </GlassToolbarGroup>
      </GlassToolbar>
    </div>
  )
}
