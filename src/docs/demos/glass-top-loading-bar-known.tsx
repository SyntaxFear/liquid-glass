import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

const bar = createLoadingBar()
const photos = ['#0a5fd6', '#0f766e', '#b45309', '#7e22ce', '#be123c', '#15803d']

// Here the page knows how far it is: `bar.set` after each photo, so the line goes from one to the next and
// a screen reader is told the number. In a colour of its own, along the top of its box.
export default function Demo() {
  const [shown, setShown] = useState(photos.length)
  useEffect(() => {
    if (shown === photos.length) return
    bar.start()
    return () => bar.done()
  }, [shown === photos.length])
  useEffect(() => {
    if (shown === photos.length) return
    if (shown) bar.set(shown / photos.length)
    const id = setTimeout(() => setShown(shown + 1), 420 + (shown % 3) * 320)
    return () => clearTimeout(id)
  }, [shown])
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      {/* A page */}
      <div className="relative w-full overflow-hidden rounded-[20px] border border-black/10 bg-white p-2 dark:border-white/12 dark:bg-[#1c1d20]">
        <GlassTopLoadingBar controller={bar} color="#ff2d55" label="Loading photos" className="absolute" />
        <ul className="grid grid-cols-3 gap-2">
          {photos.map((colour, i) => (
            <li key={colour} className="aspect-square rounded-[12px] bg-current/5">
              {i < shown && <span className="block size-full rounded-[inherit] transition-opacity duration-200 starting:opacity-0" style={{ background: colour }} />}
            </li>
          ))}
        </ul>
      </div>
      <GlassButton size="sm" onClick={() => setShown(0)}>Load again</GlassButton>
    </div>
  )
}
