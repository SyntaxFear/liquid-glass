import { GlassQuestionnaire, type GlassQuestion } from '@/components/liquid-glass/glass-questionnaire'

const questions: GlassQuestion[] = [
  {
    id: 'who',
    title: 'Who is coming along?',
    required: true,
    options: [
      { value: 'one', label: 'Just me' },
      { value: 'two', label: 'Two of us' },
      { value: 'family', label: 'A family', description: 'Rooms next to each other, dinner at seven' },
    ],
    other: true,
  },
  {
    id: 'likes',
    type: 'multiple',
    title: 'What should there be time for?',
    description: 'As many as you like.',
    options: [
      { value: 'walks', label: 'Long walks' },
      { value: 'food', label: 'Good food' },
      { value: 'old', label: 'Old towns' },
      { value: 'nothing', label: 'Nothing at all' },
    ],
  },
  { id: 'pace', type: 'scale', title: 'How full should a day be?', minLabel: 'One thing', maxLabel: 'Every hour' },
  { id: 'more', type: 'text', title: 'Anything we should know?', placeholder: 'A knee, a birthday, a fear of boats' },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** Sends the answers. Yours asks a server. */
const send = () => new Promise((done) => setTimeout(done, 1200))

// Press an answer, or its number once you have pressed the card: the question slides away, and the glass
// takes the size of the next one. Where several can be chosen, Next or Enter goes on. At the end all the
// answers stand on the card; press one to change it, and Next brings you back. Behind it, only the Press
// demo's fine grid on the page's own colour: plain DOM, every cell draws its own top and left line,
// fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-start justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassQuestionnaire aria-label="About your trip" questions={questions} onComplete={send} />
    </div>
  )
}
