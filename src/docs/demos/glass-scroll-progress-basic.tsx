import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'

const parts = [
  ['The last ferry', 'It leaves at ten past eleven, and nobody has ever seen it leave on time. The captain waits for the baker, who brings the bread for the island, and the baker waits for the bread.', '#be123c'],
  ['Forty minutes', 'There is one bench on deck that is out of the wind. It is never free, because whoever finds it stays, and tells the next one where the second best place is.', '#0f766e'],
  ['The harbour', 'You see the light long before the land. Then a wall, then a man with a rope, who has done this every night since he was fourteen and still looks pleased when it works.', '#b45309'],
  ['Bread at midnight', 'The whole island is awake for it. Nobody says why. You are handed the end of a loaf, and that is how you know that you have arrived.', '#7e22ce'],
]

/** A part of it has been read already. */
const goOn = (story: HTMLElement | null) => void (story && (story.scrollTop = 330))

// A story in a window. Scroll it: the line along the top grows with the page, and is full at its end.
// The bead at its head is glass, and bends what goes by under it.
export default function Demo() {
  return (
    // kit-ok: a page
    <div className="relative w-full max-w-md overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassScrollProgress className="absolute" />
      <div ref={goOn} className={`h-[26rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The story">
        {parts.map(([title, text, colour]) => (
          <section key={title}>
            <div aria-hidden className="h-36" style={{ background: colour }} />
            <h3 className="px-5 pt-5 text-[20px] leading-7 font-semibold">{title}</h3>
            <p className="px-5 pt-1 pb-8 text-[15px] leading-6 text-pretty text-neutral-600 dark:text-neutral-400">{text}</p>
          </section>
        ))}
      </div>
      <GlassScrollBar />
    </div>
  )
}
