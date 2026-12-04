import { HugeiconsIcon } from '@hugeicons/react'
import { Share08Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the page dims and a pane of glass comes up from the bottom edge, a little past its
// place, then settled. Drag it down by anywhere that is not a control, and let go: it goes, or
// comes back. Escape, Cancel and a press outside close it too, and give focus back to the button.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassSheet onOpenChange={(open) => open && setCopied(false)}>
        <GlassSheetTrigger size="lg" icon={<HugeiconsIcon icon={Share08Icon} />} iconPosition="start">
          {copied ? 'Link copied' : 'Share'}
        </GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Share Board</GlassSheetTitle>
          <GlassSheetDescription>Anyone with the link can open it until you turn it off.</GlassSheetDescription>
          <div className="mt-1 flex flex-col gap-4">
            <Switch label="Let them comment" labelSide="right" checked />
            <Switch label="Let them edit" labelSide="right" checked={false} />
          </div>
          <GlassSheetFooter>
            <GlassSheetClose>Cancel</GlassSheetClose>
            <GlassSheetClose variant="solid" onClick={() => setCopied(true)}>
              Copy Link
            </GlassSheetClose>
          </GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
