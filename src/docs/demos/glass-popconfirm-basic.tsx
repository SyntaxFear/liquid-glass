import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { MailSend01Icon } from '@hugeicons/core-free-icons'

import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** Sends the letter. Yours asks a server. */
const send = () => new Promise((done) => setTimeout(done, 1400))

// Press it: the button unfolds into the question. The focus is on "Not yet", the answer that changes
// nothing; Escape and a press outside are the same answer. Press Send and the question waits, with a
// spinner in the answer, until the letter is out; then it folds back into the button, which says so.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [sent, setSent] = useState(false)
  return (
    <div className="relative isolate flex h-[20rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassPopconfirm
        size="lg"
        title={sent ? 'Send it once more?' : 'Send to all 214 guests?'}
        description="They get the letter at once. It cannot be called back."
        confirmLabel="Send"
        cancelLabel="Not yet"
        pendingLabel="Sending"
        onConfirm={async () => {
          await send()
          setSent(true)
        }}
      >
        <HugeiconsIcon icon={MailSend01Icon} />
        {sent ? 'Letter sent' : 'Send the letter'}
      </GlassPopconfirm>
    </div>
  )
}
