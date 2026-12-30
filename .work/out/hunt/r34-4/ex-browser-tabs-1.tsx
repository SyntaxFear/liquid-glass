'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Image01Icon, MapsIcon, Note01Icon } from '@hugeicons/core-free-icons'
import { useRef, useState } from 'react'

import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const PAGES: GlassBrowserTab[] = [
  { value: 'trip', label: 'Trip to Lisbon', icon: <HugeiconsIcon icon={Note01Icon} /> },
  { value: 'map', label: 'Map', icon: <HugeiconsIcon icon={MapsIcon} /> },
  { value: 'photos', label: 'Photos', icon: <HugeiconsIcon icon={Image01Icon} /> },
]

// Close a tab: the others keep their width until the pointer has left the bar, so the next cross lies
// where the last one was. The plus opens a new one, and a tab can be dragged to another place.
// Behind the bar, the Press demo's fine grid on the page's own colour, centred on it: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [tabs, setTabs] = useState(PAGES)
  const [tab, setTab] = useState<string | null>('trip')
  const count = useRef(0)
  const add = () => {
    const value = `new-${++count.current}`
    setTabs((all) => [...all, { value, label: `Untitled ${count.current}`, icon: <HugeiconsIcon icon={Note01Icon} /> }])
    setTab(value)
  }
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-col items-center justify-center gap-4">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <GlassBrowserTabs aria-label="Open pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={add}>
        {tabs.map((page) => (
          <GlassBrowserTabsPanel key={page.value} value={page.value} className="px-4 text-center text-sm text-black/60 dark:text-white/60">
            {page.label}
          </GlassBrowserTabsPanel>
        ))}
        {tabs.length === 0 && <p className="text-sm text-black/60 dark:text-white/60">Nothing is open.</p>}
      </GlassBrowserTabs>
    </div>
  )
}
