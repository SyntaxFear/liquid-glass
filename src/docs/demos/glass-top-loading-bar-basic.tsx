import { useEffect, useState } from 'react'

import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

const bar = createLoadingBar()

const pages = [
  { name: 'Trips', title: 'Three days in Svaneti', text: 'Mestia, the towers of Ushguli, and the glacier under Shkhara.', sky: '#0f766e', hill: '#134e4a', snow: '#ccfbf1', takes: 1700 },
  { name: 'Guides', title: 'Nino, Tariku and Ana', text: 'They know every path, and which of them is under snow.', sky: '#b45309', hill: '#7c2d12', snow: '#fde68a', takes: 3200 },
  { name: 'Prices', title: 'From 240 lari a day', text: 'With a guide, two meals and a bed. Children pay half.', sky: '#1d4ed8', hill: '#1e3a8a', snow: '#dbeafe', takes: 60 },
]

/** As your router or your fetch does: here is the page, after a while. */
const load = (page: (typeof pages)[number]) => new Promise<typeof page>((done) => setTimeout(() => done(page), page.takes))

// A site in a window, whose first page is on its way as you come. Press Guides: the line sets off along the
// top, slows down as the wait grows, and runs out when the page is there; its bead bends the picture under
// it. Prices is there in 60 ms, so nothing shows for it. Press two in a row, and the line waits for both.
export default function Demo() {
  const [page, setPage] = useState(pages[0])
  useEffect(() => void bar.track(load(pages[0])), [])
  return (
    // kit-ok: a page
    <div className="relative w-full max-w-md overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassTopLoadingBar controller={bar} className="absolute" />
      <div aria-hidden className="relative h-36 overflow-hidden" style={{ background: page.sky }}>
        <div className="absolute top-3 right-14 size-14 rounded-full" style={{ background: page.snow }} />
        <div className="absolute -bottom-20 -left-6 size-52 rounded-full" style={{ background: page.hill }} />
        <div className="absolute top-0 left-24 h-24 w-3" style={{ background: page.snow }} />
        <div className="absolute top-0 left-40 h-14 w-3" style={{ background: page.hill }} />
      </div>
      <div className="p-5">
        <h3 className="text-[17px] leading-6 font-semibold">{page.title}</h3>
        <p className="mt-1 min-h-10 text-sm text-neutral-600 dark:text-neutral-400">{page.text}</p>
        <nav aria-label="Site" className="mt-4 flex gap-1">
          {pages.map((to) => (
            <GlassSoftButton key={to.name} variant={to === page ? 'quiet' : 'bare'} aria-current={to === page ? 'page' : undefined} onClick={async () => setPage(await bar.track(load(to)))}>
              {to.name}
            </GlassSoftButton>
          ))}
        </nav>
      </div>
    </div>
  )
}
