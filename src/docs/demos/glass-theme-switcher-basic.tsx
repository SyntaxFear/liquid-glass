import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The three, and the one: they say the same, since they switch the same thing. Here that is the picture
// alone (`target`), and nothing is remembered; leave both out, and it is your whole page. Choose the
// first sign, then turn your system dark: the picture goes along. Behind it is Popover's grid.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl flex-col items-center justify-center gap-8">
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
      <div id="bay" aria-hidden className="group/bay relative h-52 w-full max-w-xs overflow-clip rounded-[28px] bg-[#bfe3ff] data-[theme=dark]:bg-[#141c3a]">
        <span className="absolute top-8 right-12 size-14 rounded-full bg-[#ffc53d] group-data-[theme=dark]/bay:bg-[#f4efe0]" />
        <span className="absolute top-6 right-8 hidden size-14 rounded-full bg-[#141c3a] group-data-[theme=dark]/bay:block" />
        <span className="absolute -bottom-20 -left-10 size-56 rounded-full bg-[#5fbf8a] group-data-[theme=dark]/bay:bg-[#1f4a4d]" />
        <span className="absolute -right-12 -bottom-28 size-60 rounded-full bg-[#3a9d74] group-data-[theme=dark]/bay:bg-[#17383f]" />
        <span className="absolute inset-x-0 bottom-0 h-10 bg-[#3b82f6] group-data-[theme=dark]/bay:bg-[#0f2f6b]" />
        <span className="absolute bottom-10 left-16 h-9 w-11 rounded-t-lg bg-[#fbf7ee] group-data-[theme=dark]/bay:bg-[#0e1a2b]" />
        <span className="absolute bottom-13 left-20 size-3 rounded-[3px] bg-[#8fb4d9] group-data-[theme=dark]/bay:bg-[#ffd25c]" />
      </div>
      <div className="flex items-center gap-3">
        <GlassThemeSwitcher target="#bay" storageKey={null} />
        <GlassThemeSwitcher compact target="#bay" storageKey={null} />
      </div>
    </div>
  )
}
