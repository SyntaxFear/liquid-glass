'use client'

import { useState } from 'react'

import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const WORKSPACES = [
  { value: 'harbour', name: 'Harbour', detail: '24 members' },
  { value: 'studio', name: 'North Studio', detail: '6 members' },
  { value: 'home', name: 'Personal', detail: 'Just you' },
]

// Press the button and go over to another: here that takes a second, and a mark turns on the button
// until the promise has settled. The last row adds a workspace.
// Behind it is Popover's grid: plain DOM, fainter towards the edge.
export default function Demo() {
  const [workspaces, setWorkspaces] = useState(WORKSPACES)
  const add = () => setWorkspaces((all) => [...all, { value: `new-${all.length}`, name: `Workspace ${all.length + 1}`, detail: 'Just you' }])
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-start justify-center pt-12">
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
      <GlassWorkspaceSwitcher workspaces={workspaces} onValueChange={() => new Promise((done) => setTimeout(done, 1000))} onAdd={add} align="center" />
    </div>
  )
}
