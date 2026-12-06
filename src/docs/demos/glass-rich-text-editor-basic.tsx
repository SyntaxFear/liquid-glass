import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

const plan = `<h2>Three days in Lisbon</h2>
<p>We land on <strong>Friday at 18:40</strong>. Ines has the keys, and the door code is <code>4821</code>.</p>
<ul>
  <li>Alfama on foot, before the heat</li>
  <li>The <em>late</em> ferry to Cacilhas</li>
  <li>Dinner at <a href="https://example.com/taberna">Taberna da Rua</a>, a table for six</li>
</ul>
<blockquote><p>Bring good shoes: it is all hills.</p></blockquote>`

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Select a few words: the tools for them come up over them. Write `- ` or `## ` at the start of a line, or
// **two stars** round a word, and it takes shape; undo gives the marks back. Behind it, only the Press demo's
// fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[28rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassRichTextEditor aria-label="Plan for Lisbon" defaultValue={plan} placeholder="Where to, and with whom?" />
    </div>
  )
}
