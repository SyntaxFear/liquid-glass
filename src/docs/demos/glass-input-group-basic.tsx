import { useRef, useState } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Copy: it lies in the field's own glass, and says Copied for a moment. A press on `https://`
// puts the caret in the input, as a press on a label would.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [link, setLink] = useState('board.example/porto')
  const [copied, setCopied] = useState(false)
  const back = useRef(0)
  const copy = () => {
    void navigator.clipboard?.writeText(`https://${link}`).catch(() => {})
    setCopied(true)
    clearTimeout(back.current)
    back.current = window.setTimeout(() => setCopied(false), 1600)
  }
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
      <GlassInputGroup size="lg" className="w-96 max-w-full">
        <GlassInputGroupText>https://</GlassInputGroupText>
        <GlassInputGroupInput aria-label="Link to the board" value={link} onValueChange={setLink} spellCheck={false} />
        <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
      </GlassInputGroup>
    </div>
  )
}
