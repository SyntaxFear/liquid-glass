'use client'

import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'

/** Two and a half seconds of work, in pieces, as a file comes over a line. */
async function chart({ signal, progress }: GlassDownload) {
  for (let piece = 0; piece <= 20; piece++) {
    signal.throwIfAborted()
    progress(piece / 20)
    await new Promise((next) => setTimeout(next, 120))
  }
  return new Blob(['Ten lighthouses, from north to south.\n'], { type: 'text/plain' })
}

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press it: the arrow turns into a ring that fills, and the word into how far it is. Press again to
// stop it. The file here is made on the spot; with `href` the button fetches yours by itself.
// Behind them, the Press demo's fine grid on the page's own colour, centred on the row: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-wrap content-center items-center justify-center gap-3 px-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassDownloadButton size="lg" filename="Lighthouses.txt" onDownload={chart} />
      <GlassDownloadButton size="lg" iconOnly label="Download the tide table" filename="Tides.txt" onDownload={chart} />
    </div>
  )
}
