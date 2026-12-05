import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlobeIcon, Idea01Icon } from '@hugeicons/core-free-icons'

import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'

const models = [
  { value: 'fast', label: 'Fast', description: 'For most questions' },
  { value: 'careful', label: 'Careful', description: 'Thinks longer, checks itself' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write: Enter sends, Shift+Enter begins a line, and the glass grows with the text. The answer takes three
// seconds here, and until then the button is Stop. Files can be chosen, pasted, or dropped on the box, and the
// name of the model opens the others. Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [asked, setAsked] = useState('')
  const [answering, setAnswering] = useState(false)
  const [search, setSearch] = useState(true)
  useEffect(() => {
    if (!answering) return
    const timer = setTimeout(() => setAnswering(false), 3000)
    return () => clearTimeout(timer)
  }, [answering])
  return (
    <div className="relative isolate grid min-h-[24rem] w-full max-w-xl grid-cols-[minmax(0,1fr)] grid-rows-[1fr_auto_1fr] gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex items-end justify-end">
        {asked && <p className="line-clamp-4 max-w-[80%] rounded-[20px] bg-[#1e6ef4] px-4 py-2 text-[15px] leading-6 wrap-anywhere whitespace-pre-line text-white">{asked}</p>}
      </div>
      <GlassPromptInput
        placeholder="Ask about your trip"
        accept="image/*,.pdf"
        maxFiles={5}
        voice
        running={answering}
        onStop={() => setAnswering(false)}
        onSend={({ text, files }) => {
          setAsked(text || files.map(({ file }) => file.name).join(', '))
          setAnswering(true)
        }}
      >
        <GlassPromptTool icon={<HugeiconsIcon icon={GlobeIcon} />} pressed={search} onPressedChange={setSearch}>
          Search
        </GlassPromptTool>
        <GlassPromptTool icon={<HugeiconsIcon icon={Idea01Icon} />} defaultPressed={false}>
          Think
        </GlassPromptTool>
        <GlassPromptModel models={models} />
      </GlassPromptInput>
    </div>
  )
}
