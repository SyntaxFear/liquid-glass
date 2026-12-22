import { useState } from 'react'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const issues = ['Night trains', 'Harbours', 'Borders']

const text = [
  'The 23:55 to Batumi leaves from the far platform, and everybody on it seems to know everybody else. Somebody has brought a watermelon. By Mtskheta it has been cut, and there is a slice of it on every knee in the carriage.',
  'You sleep in pieces. The train stops at stations that have a lamp, a bench and a dog, waits there for no reason that anybody can give, and goes on. At four the window is black, at five it is grey, and then all at once it is green and there are palms in it.',
  'Manana, who has worked this line for thirty-one years, wakes each compartment with tea and the same sentence: the sea is on the left. She has seen it, she says, about nine thousand times. She still looks.',
  'On the way back we took the day train. It is faster, it has screens, and nobody spoke to us at all.',
]

// A strip from side to side in place of the pill. Read down the page and it goes out of the way;
// scroll up a little, anywhere, and it is back. Tab into it brings it back too.
export default function Demo() {
  const [at, setAt] = useState(issues[0])
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-96 overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The article">
        <GlassNavbar variant="bar" hideOnScroll skipTo="#slow-line">
          <GlassNavbarBrand href="#slow-line">Slow Line</GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Slow Line">
            {issues.map((name) => (
              <GlassNavbarLink key={name} href="#slow-line" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction>Subscribe</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <article id="slow-line" className="mx-auto max-w-lg px-6 pt-8 pb-12">
          <div aria-hidden className="grid h-36 grid-cols-6 overflow-hidden rounded-2xl">
            {['#0b3b5c', '#0f766e', '#eab308', '#c2410c', '#be123c', '#4c1d95'].map((colour) => (
              <span key={colour} style={{ background: colour }} />
            ))}
          </div>
          <h3 className="mt-6 text-[28px] leading-9 font-semibold">The sea is on the left</h3>
          {text.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-[15px] leading-6 text-neutral-700 dark:text-neutral-300">
              {paragraph}
            </p>
          ))}
        </article>
      </div>
      <GlassScrollBar />
    </div>
  )
}
