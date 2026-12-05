import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const code = `
import { useState } from 'react'

/** The boats that still leave today. */
export function Ferries({ pier = 2 }: { pier?: number }) {
  const [open, setOpen] = useState(false)
  const next = useNextFerry(pier, { every: 20 })

  if (!next) return <p>The last one has gone.</p>
  return <Departure at={next.time} open={open} onOpenChange={setOpen} />
}
`

// The copy button has all of it, without the numbers. Two lines are marked. On a phone the long ones
// scroll, and fade out at the side where there is more.
export default function Demo() {
  return <GlassCodeBlock title="ferries.tsx" lang="tsx" code={code} lineNumbers marks="6,8" className="max-w-2xl" />
}
