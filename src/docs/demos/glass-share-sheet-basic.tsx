import { HugeiconsIcon } from '@hugeicons/react'
import { Bookmark02Icon, BubbleChatIcon, Calendar03Icon, Mail01Icon, Note01Icon, PrinterIcon, Share08Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const people = ['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl', 'Omar Haddad', 'Priya Nair', 'Luca Ferri']

/** A small drawing of the walk: a hill, the water and the sun. */
const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#8fd0ff" d="M0 0h48v48H0z"/><circle cx="34" cy="14" r="6" fill="#ffd23f"/><path fill="#2f9e6e" d="M0 32 16 17l17 15z"/><path fill="#1c6fd1" d="M0 32h48v16H0z"/></svg>')}`

// Press it: the sheet comes up with what is shared at its top. Draw a row sideways for more people, or
// go along it with the arrow keys. Copy link says so on itself; everything else closes the sheet. More
// is only there on a device with a share sheet of its own, and hands the walk to that.
export default function Demo() {
  const [last, setLast] = useState('')
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassShareSheet>
        <GlassShareSheetTrigger size="lg" icon={<HugeiconsIcon icon={Share08Icon} />} iconPosition="start">
          Share
        </GlassShareSheetTrigger>
        <GlassShareSheetContent title="Harbour walk" description="6 km, two hours, one good café" url="https://tide.app/walks/harbour" image={picture}>
          <GlassShareSheetRow label="People">
            {people.map((name) => (
              <GlassShareSheetTarget key={name} label={name} shape="circle" onSelect={() => setLast(`Sent to ${name}`)} />
            ))}
          </GlassShareSheetRow>
          <GlassShareSheetRow label="Apps">
            <GlassShareSheetTarget label="Messages" icon={<HugeiconsIcon icon={BubbleChatIcon} />} color="#168529" onSelect={() => setLast('Opened in Messages')} />
            <GlassShareSheetTarget label="Mail" icon={<HugeiconsIcon icon={Mail01Icon} />} color="#1e6ef4" onSelect={() => setLast('Opened in Mail')} />
            <GlassShareSheetTarget label="Notes" icon={<HugeiconsIcon icon={Note01Icon} />} color="#976a13" onSelect={() => setLast('Added to Notes')} />
            <GlassShareSheetTarget label="Calendar" icon={<HugeiconsIcon icon={Calendar03Icon} />} color="#df2530" onSelect={() => setLast('Added to Calendar')} />
            <GlassShareSheetMore />
          </GlassShareSheetRow>
          <GlassShareSheetActions>
            <GlassShareSheetCopy />
            <GlassShareSheetAction label="Save for later" icon={<HugeiconsIcon icon={Bookmark02Icon} />} onSelect={() => setLast('Saved for later')} />
            <GlassShareSheetAction label="Print the map" icon={<HugeiconsIcon icon={PrinterIcon} />} onSelect={() => setLast('Sent to the printer')} />
          </GlassShareSheetActions>
        </GlassShareSheetContent>
      </GlassShareSheet>
      <p role="status" className="absolute inset-x-0 bottom-20 text-center text-sm text-neutral-600 dark:text-neutral-400">
        {last}
      </p>
    </div>
  )
}
