import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'

const BEGIN: GlassLeaderboardEntry[] = [
  { id: 'yuki', name: 'Yuki Ono', score: 1204 },
  { id: 'ana', name: 'Ana Beridze', score: 1130 },
  { id: 'kwame', name: 'Kwame Mensah', score: 1088 },
  { id: 'priya', name: 'Priya Raman', score: 1042, change: 2 },
  { id: 'jonas', name: 'Jonas Weber', score: 996, change: 0 },
  { id: 'amara', name: 'Amara Osei', score: 970, change: -1 },
  { id: 'tomas', name: 'Tomás Oliveira', score: 811, change: -1 },
  { id: 'lena', name: 'Lena Fischer', score: 744, change: 1 },
  { id: 'mina', name: 'Mina Sato', score: 702, change: 0, me: true },
]
const COLS = 13
const ROWS = 17

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}
// Press Next round: everybody scores, the numbers roll, and whoever is ahead now moves past the others, onto the
// steps too. Mina is you, and is there though she is not among the first six. Behind them, only the Press demo's
// fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [items, setItems] = useState(BEGIN)
  const [round, setRound] = useState(1)
  const next = () => {
    // (Not by chance: it is the same show every time.)
    setItems((all) => all.map((one, i) => ({ ...one, change: undefined, score: (one.score ?? 0) + ((i * 97 + round * 211) % 340) })))
    setRound((n) => n + 1)
  }
  return (
    <div className="relative isolate flex min-h-[42rem] w-full max-w-xl flex-col items-center justify-center gap-6 py-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassLeaderboard aria-label="This week" className="max-w-100 text-neutral-900 dark:text-white" podium max={6} items={items} />
      <GlassButton size="sm" onClick={next}>
        Next round
      </GlassButton>
    </div>
  )
}
