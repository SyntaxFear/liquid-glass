'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, MusicNote03Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const COLS = 13
const ROWS = 4

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a button under the island: the second thing that goes on buds off the pill's end, and melts
// back in when it is over. Press the pill or the droplet, and it opens into its whole story.
// Behind it, the Press demo's fine grid on the page's own colour, centred on the island: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [timer, setTimer] = useState(true)
  const [song, setSong] = useState(false)
  const [minutes, setMinutes] = useState(8)
  const activities: GlassActivity[] = []
  if (timer)
    activities.push({
      id: 'timer',
      label: 'Pasta timer',
      leading: <HugeiconsIcon icon={Clock01Icon} />,
      trailing: `${minutes} min`,
      content: (
        <>
          <GlassPopoverTitle>Pasta</GlassPopoverTitle>
          <GlassPopoverDescription>{`Ready in ${minutes} minutes. The water boils already.`}</GlassPopoverDescription>
          <div className="grid grid-cols-2 gap-2">
            <GlassSoftButton size="lg" onClick={() => setMinutes(minutes + 5)}>
              5 minutes more
            </GlassSoftButton>
            <GlassSoftButton size="lg" onClick={() => setTimer(false)}>
              Stop
            </GlassSoftButton>
          </div>
        </>
      ),
    })
  if (song)
    activities.push({
      id: 'song',
      label: 'Now playing',
      leading: <HugeiconsIcon icon={MusicNote03Icon} />,
      trailing: 'Side B',
      content: (
        <>
          <GlassPopoverTitle>Side B, third song</GlassPopoverTitle>
          <GlassPopoverDescription>In the kitchen, quietly.</GlassPopoverDescription>
          <GlassSoftButton size="lg" onClick={() => setSong(false)}>
            Stop
          </GlassSoftButton>
        </>
      ),
    })
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl flex-col items-center justify-between pt-6">
      <div aria-hidden className="absolute inset-x-0 top-11 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <GlassDynamicIsland activities={activities} />
      <div className="flex gap-3">
        <GlassButton size="sm" onClick={() => setTimer(!timer)}>
          {timer ? 'Stop the timer' : 'Start a timer'}
        </GlassButton>
        <GlassButton size="sm" onClick={() => setSong(!song)}>
          {song ? 'Stop the song' : 'Play a song'}
        </GlassButton>
      </div>
    </div>
  )
}
