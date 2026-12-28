import { useEffect, useRef } from 'react'

import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const LOG = [
  ['First light', 'We left the harbour before the gulls were up. The water lay flat, and the oars were the only sound for an hour.'],
  ['The first lighthouse', 'White, with a red band, and no one in it. A cat watched us from the step and did not come down.'],
  ['Wind', 'By noon it had turned to the west. We put up the small sail and ate bread with one hand.'],
  ['The island', 'It was further than the map says. We came in under the cliffs and pulled the boat over the stones.'],
  ['Evening', 'A fire, a pot, and the second lighthouse across the sound, once every eight seconds.'],
  ['Rain', 'All night on the canvas. In the morning the path had become a stream, and we took it anyway.'],
  ['The way home', 'With the tide this time. Nobody rowed, and nobody said much.'],
]

// Scroll the log: some way down the button comes up, and a press takes you back to the first line.
// Here it is kept in the frame (`absolute`); on a page of yours it floats over the corner by itself.
export default function Demo() {
  // (The demo begins some way down, so that the button is there to be seen.)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => void box.current?.scrollTo({ top: 220, behavior: 'instant' }), [])
  return (
    // kit-ok: a page, with a button of glass over it: flat, as in Message Scroller's demo
    <div className="relative w-full max-w-sm overflow-clip rounded-[20px] border border-black/10 bg-neutral-100 text-black dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div ref={box} tabIndex={0} role="region" aria-label="Log" className={`h-[22rem] overflow-y-auto px-6 py-5 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${NO_BARS}`}>
        {LOG.map(([title, text]) => (
          <section key={title} className="pb-6 text-[15px] leading-6">
            <h3 className="pb-1 font-semibold">{title}</h3>
            <p className="opacity-70">{text}</p>
          </section>
        ))}
      </div>
      <GlassScrollBar />
      <GlassBackToTop after={120} className="absolute" />
    </div>
  )
}
