import { useState } from 'react'

import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write 482 196, or paste it with its space: each digit drops into its cell while the lit rim moves
// on, and a light runs across. Any other six digits are wrong: they turn red and shake, and the next
// digit begins a new code.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the cells: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)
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
      <GlassOtpInput
        aria-label="Code from the message"
        groups={[3, 3]}
        onValueChange={() => setAnswer(null)}
        onComplete={(code) => setAnswer(code === '482196' ? 'right' : 'wrong')}
        success={answer === 'right'}
        invalid={answer === 'wrong'}
      />
      <p role="status" className="absolute top-[calc(50%+44px)] text-sm text-neutral-600 dark:text-neutral-400">
        {answer === 'right' ? 'That is it. You are in.' : answer === 'wrong' ? 'Not that one. Try 482 196.' : 'The code is 482 196'}
      </p>
    </div>
  )
}
