import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const all = [
  { id: 'nino', name: 'Nino', ask: 'Two nights, 12 to 14 October', note: 'We come by bicycle. Is there a dry place for three of them?' },
  { id: 'tom', name: 'Tom', ask: 'One night, 15 October', note: 'We arrive late, after ten. Is that all right?' },
  { id: 'aylin', name: 'Aylin', ask: 'Four nights, 20 to 24 October', note: 'Four of us and a small dog, who sleeps a lot.' },
]

// Requests to be answered. An answer takes the card out of the pile, and the next one comes up: the list
// is the page's own, and the pile follows it. Put one aside with a flick to look at the next first.
export default function Demo() {
  const [open, setOpen] = useState(all)
  // (Begun again it is a new pile, with the first request on top.)
  const [round, setRound] = useState(0)
  const startAgain = () => {
    setOpen(all)
    setRound(round + 1)
  }
  const answer = (id: string) => setOpen(open.filter((request) => request.id !== id))
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <GlassCardStack key={round} aria-label="Requests" className="min-h-60 max-w-80" empty="All answered">
        {open.map(({ id, name, ask, note }) => (
          <article key={id} className="flex h-full flex-col gap-1">
            <h3 className="text-[17px] leading-6 font-semibold">{name}</h3>
            <p className="text-[13px] leading-5 opacity-70">{ask}</p>
            <p className="mt-2 text-sm leading-6">{note}</p>
            <div className="mt-auto flex gap-2 pt-4">
              <GlassSoftButton size="lg" variant="solid" className="flex-1" onClick={() => answer(id)}>
                Accept
              </GlassSoftButton>
              <GlassSoftButton size="lg" className="flex-1" onClick={() => answer(id)}>
                Decline
              </GlassSoftButton>
            </div>
          </article>
        ))}
      </GlassCardStack>
      <GlassButton size="sm" disabled={open.length === all.length} onClick={startAgain}>
        Start again
      </GlassButton>
    </div>
  )
}
