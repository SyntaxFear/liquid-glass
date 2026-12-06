import { useEffect, useState } from 'react'

import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

type Place = { title: string; about: string }
const place: Place = {
  title: 'The hut at 3,653 metres',
  about: 'An old weather station under the glacier. Forty beds, one stove, and water from the snow. Nobody books: whoever comes first sleeps inside.',
}

/** The hut under the mountain, in flat shapes. */
const Picture = () => (
  <svg aria-hidden viewBox="0 0 256 112" preserveAspectRatio="xMidYMid slice" className="h-28 w-full rounded-[10px]">
    <path fill="#bfe0f5" d="M0 0h256v112H0z" />
    <path fill="#8ea6bb" d="M0 92 96 14l44 40 26-22 90 62v18H0z" />
    <path fill="#fff" d="m96 14 30 27-14 5-14-7-15 9-9-16z" />
    <path fill="#c8553d" d="M150 78h58l-8-14h-42z" />
    <path fill="#f4ede1" d="M154 78h50v20h-50z" />
    <path fill="#3b4a57" d="M172 84h12v14h-12z" />
    <path fill="#fff" d="M0 98c60-8 170-8 256 0v14H0z" />
  </svg>
)

/** What the card holds is made when it opens: this is the moment to ask for it. */
function Preview() {
  const [found, setFound] = useState<Place | null>(null)
  useEffect(() => {
    const id = setTimeout(() => setFound(place), 900)
    return () => clearTimeout(id)
  }, [])
  return (
    <GlassSkeleton loading={!found} lines={2} label="Loading the place" className="text-sm">
      {found && (
        <span className="flex flex-col gap-2">
          <Picture />
          <span className="mt-1 font-semibold">{found.title}</span>
          <span>{found.about}</span>
        </span>
      )}
    </GlassSkeleton>
  )
}

// The card is asked for when it opens: two grey lines at first, then the page behind the link, and
// the glass grows down around it. Nothing is fetched for a link that nobody rests on.
export default function Demo() {
  return (
    <div className="flex h-[22rem] w-full max-w-md justify-center pt-10">
      <GlassHoverCard>
        <p className="text-[17px] leading-7 text-neutral-900 dark:text-white">
          We sleep in <GlassHoverCardTrigger href="#hut">the old weather station</GlassHoverCardTrigger>.
        </p>
        <GlassHoverCardContent>
          <Preview />
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
