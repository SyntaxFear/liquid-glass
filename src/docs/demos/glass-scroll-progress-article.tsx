import { useRef } from 'react'

import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'

const more = ['Nine kinds of mole', 'Tyres and tea', 'Rain in Mestia', 'Whales, maybe']

// Under the text there is more, which is not to be read to the end: with `from` the line goes by the
// text alone. Scroll: it is full as the last line of the recipe comes into view.
export default function Demo() {
  const text = useRef<HTMLElement>(null)
  return (
    // kit-ok: a page
    <div className="relative w-full max-w-md overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassScrollProgress from={text} color="#d9481c" className="absolute" />
      <div className={`h-80 overflow-y-auto rounded-[19px] px-5 pt-5 pb-6 ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The recipe">
        <article ref={text} className="space-y-3 text-[15px] leading-6 text-pretty">
          <h3 className="text-[20px] leading-7 font-semibold">Bread at five</h3>
          <p>Mix the flour and the water before you go to bed, and leave the salt out. It will look like nothing at all. That is right.</p>
          <p>At four, add the salt and the yeast. Fold it over itself from four sides, wait a quarter of an hour, and do it again, three times in all.</p>
          <p>At half past four the oven goes on, as hot as it gets, with the pot in it. The dough goes into the hot pot, and the lid on that.</p>
          <p>Twenty minutes with the lid, twenty without. Then the hard part: leave it alone until it no longer sings.</p>
        </article>
        <h4 className="mt-10 text-sm font-semibold">More to read</h4>
        <ul className="mt-2 grid grid-cols-2 gap-3">
          {more.map((title) => (
            <li key={title} className="flex h-28 items-end rounded-2xl bg-[#0f766e] p-4 text-sm font-semibold text-white">
              {title}
            </li>
          ))}
        </ul>
      </div>
      <GlassScrollBar />
    </div>
  )
}
