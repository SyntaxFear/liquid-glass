import { useState } from 'react'

import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a number, or drag the lens to it: it travels there as clear glass and settles. Go on with the
// arrow and the row keeps its width: the numbers go by under the current one. On a phone there is only
// "3 of 12" between the arrows. Behind it, only the Press demo's fine grid on the page's own colour:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [page, setPage] = useState(3)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassPagination pages={12} page={page} onPageChange={setPage} size="lg" />
    </div>
  )
}
