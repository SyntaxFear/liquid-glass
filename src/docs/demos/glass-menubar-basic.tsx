import { useState } from 'react'

import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press File: the glass of its menu grows out of the word. Now move along the bar, or press and hold
// and move: the same glass goes with you from menu to menu, and is as large as each. With the
// keyboard, ← and → go along the bar, open or not, and ↓ goes into the menu.
// Behind it, only the Press demo's fine grid on the page's own colour.
export default function Demo() {
  const [days, setDays] = useState(true)
  const [notes, setNotes] = useState(false)
  const [zoom, setZoom] = useState('100')
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassMenubar aria-label="Itinerary" className="justify-center">
        <GlassMenubarMenu>
          <GlassMenubarTrigger>File</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem shortcut="mod+n">
              New trip
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuItem shortcut="mod+o">
              Open…
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuSub>
              <GlassMenuSubTrigger>Open recent</GlassMenuSubTrigger>
              <GlassMenuSubContent>
                <GlassMenuItem>Georgia in May</GlassMenuItem>
                <GlassMenuItem>Lisbon</GlassMenuItem>
                <GlassMenuItem>Oslo, long weekend</GlassMenuItem>
              </GlassMenuSubContent>
            </GlassMenuSub>
            <GlassMenuSeparator />
            <GlassMenuItem shortcut="mod+p">
              Print
              <GlassMenuShortcut />
            </GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem shortcut="mod+z">
              Undo
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuItem shortcut="mod+shift+z" disabled>
              Redo
              <GlassMenuShortcut />
            </GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>View</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuCheckboxItem value="days" checked={days} onCheckedChange={setDays}>
              Day by day
            </GlassMenuCheckboxItem>
            <GlassMenuCheckboxItem value="notes" checked={notes} onCheckedChange={setNotes}>
              Notes
            </GlassMenuCheckboxItem>
            <GlassMenuSeparator />
            <GlassMenuGroup>
              <GlassMenuLabel>Zoom</GlassMenuLabel>
              <GlassMenuRadioGroup value={zoom} onValueChange={setZoom}>
                <GlassMenuRadioItem value="100">Actual size</GlassMenuRadioItem>
                <GlassMenuRadioItem value="fit">Fit the window</GlassMenuRadioItem>
              </GlassMenuRadioGroup>
            </GlassMenuGroup>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>Help</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem>Keyboard shortcuts</GlassMenuItem>
            <GlassMenuItem>Write to us</GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
      </GlassMenubar>
    </div>
  )
}
