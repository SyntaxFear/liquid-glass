import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const trains = [
  { to: 'Batumi', at: '23:55', colour: '#0a5fd6' },
  { to: 'Zugdidi', at: '21:40', colour: '#0f766e' },
  { to: 'Poti', at: '22:10', colour: '#b45309' },
  { to: 'Ozurgeti', at: '20:15', colour: '#15803d' },
  { to: 'Kutaisi', at: '19:30', colour: '#be123c' },
  { to: 'Gori', at: '18:05', colour: '#7e22ce' },
]

// A page in a window: scroll it, and it goes by under the banner, which is glass from side to side.
// Close the banner and it slides out over the edge while the page moves up into its place.
export default function Demo() {
  const [open, setOpen] = useState(true)
  return (
    // A page
    <div className="w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-96 overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassBanner open={open} onOpenChange={setOpen} dismissible action={<GlassBannerAction>Timetable</GlassBannerAction>}>
          Night trains are back
        </GlassBanner>
        <div className="px-5 pt-5 pb-8">
          <h3 className="text-[22px] leading-7 font-semibold">Tonight from Tbilisi</h3>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Six trains, all with places to lie down.</p>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {trains.map(({ to, at, colour }) => (
              <li key={to} className="flex h-32 flex-col justify-between rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-[17px] leading-6 font-semibold">{to}</span>
                <span className="text-[28px] leading-8 font-semibold tabular-nums">{at}</span>
              </li>
            ))}
          </ul>
          {!open && (
            <GlassButton size="sm" className="mt-5" onClick={() => setOpen(true)}>
              Show the banner again
            </GlassButton>
          )}
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
