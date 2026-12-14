import { useState } from 'react'

import { BUTTON_SQUARE, GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { Glyph, INK, PLATE, QUIET } from '@/components/liquid-glass/glass-parts'

const quotes = [
  { name: 'Nino', from: 'Tbilisi', text: 'We were in Batumi before the coffee was cold.' },
  { name: 'Mateo', from: 'Oaxaca', text: 'Changed the date twice, never had to call anyone.' },
  { name: 'Aylin', from: 'Izmir', text: 'The room looked like its picture. That is rare.' },
  { name: 'Tomasz', from: 'Gdańsk', text: 'Two bikes, one dog, no questions asked.' },
  { name: 'Hana', from: 'Kyoto', text: 'The night train is the best hotel I have slept in.' },
  { name: 'Kwame', from: 'Accra', text: 'My mother booked it herself. She is eighty-one.' },
]

function Quote({ name, from, text }: (typeof quotes)[number]) {
  return (
    <figure className={`flex w-64 flex-col justify-between gap-3 rounded-[20px] p-4 text-sm leading-5 ${PLATE} ${INK}`}>
      <blockquote className="text-pretty">{text}</blockquote>
      <figcaption className={QUIET}>
        {name}, {from}
      </figcaption>
    </figure>
  )
}

// Two rows, one against the other. Take one by hand and throw it: it glides on, slows, and falls back into its
// own pace. What runs is a plate and no glass, which would be drawn anew on every frame. One button stops both: `paused` is yours, and `pauseLabel={null}` leaves out the rows' own.
export default function Demo() {
  const [paused, setPaused] = useState(false)
  const row = { draggable: true, paused, pauseLabel: null, contentClassName: 'gap-3 items-stretch' }
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <GlassMarquee aria-label="What guests say" {...row}>
        {quotes.slice(0, 3).map((quote) => (
          <Quote key={quote.name} {...quote} />
        ))}
      </GlassMarquee>
      <GlassMarquee aria-label="More of what guests say" direction="end" speed={28} {...row}>
        {quotes.slice(3).map((quote) => (
          <Quote key={quote.name} {...quote} />
        ))}
      </GlassMarquee>
      {/* (Under reduced motion nothing runs, and there is nothing to stop.) */}
      <GlassButton size="sm" aria-label={paused ? 'Play' : 'Pause'} className={`${BUTTON_SQUARE.sm} motion-reduce:hidden`} onClick={() => setPaused(!paused)}>
        <Glyph name={paused ? 'play' : 'pause'} strokeWidth={2.4} />
      </GlassButton>
    </div>
  )
}
