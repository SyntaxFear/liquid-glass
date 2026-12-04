import { useState } from 'react'

import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the plant: the pane swells out of its button. Write a word (`party`, `cat`, `+1`) and go down with the
// arrow keys, or scroll: the kinds at the foot follow. The hand beside the search is the skin tone. What you
// take stands first the next time. Behind it, only the Press demo's fine grid on the page's own colour, centred
// on the button: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [emoji, setEmoji] = useState('🌱')
  return (
    <div className="flex h-[33rem] w-full max-w-xl justify-center pt-10">
      <div className="relative isolate flex h-fit w-78 max-w-full items-center gap-3">
        <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassEmojiPicker size="lg" aria-label="Icon of the project" onEmojiSelect={setEmoji}>
          {emoji}
        </GlassEmojiPicker>
        <div className="text-neutral-900 dark:text-white">
          <p className="text-[17px] leading-6 font-semibold">Harbour garden</p>
          <p className="text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">Amara, Jonas and 9 others</p>
        </div>
      </div>
    </div>
  )
}
