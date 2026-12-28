import { HugeiconsIcon } from '@hugeicons/react'
import { Share01Icon } from '@hugeicons/core-free-icons'

import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const days = [
  ['Mestia', 'Towers, and a first short walk', '#0f766e'],
  ['Zhabeshi', '16 km along the river', '#0a5fd6'],
  ['Adishi', 'Over the ridge, a guest house', '#b45309'],
  ['Khalde', 'Across the ice water on a horse', '#be123c'],
  ['Ushguli', 'The highest village', '#7e22ce'],
  ['Shkhara', 'To the foot of the glacier', '#15803d'],
]

// A page in a window: scroll it. As its name goes by under the top, a bar of glass comes and the name
// stands in it, between the way back and the buttons, which stay the ones they were.
export default function Demo() {
  // kit-ok: a page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[26rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <div id="svaneti" className="px-4 pt-2 pb-8 sm:px-5">
          <GlassPageHeader
            level={3}
            title="Svaneti"
            description="Six days on foot, from Mestia to Ushguli."
            back={<GlassPageHeaderBack href="#svaneti">Trips</GlassPageHeaderBack>}
            actions={
              <>
                <GlassSoftButton size="lg" iconOnly aria-label="Share">
                  <HugeiconsIcon icon={Share01Icon} strokeWidth={2} />
                </GlassSoftButton>
                <GlassSoftButton size="lg" variant="solid" className="bg-[#1e6ef4]!">
                  Book
                </GlassSoftButton>
              </>
            }
          />
          <ol className="grid gap-3 sm:grid-cols-2">
            {days.map(([place, line, colour], i) => (
              <li key={place} className="flex h-36 flex-col justify-end rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-sm">Day {i + 1}</span>
                <span className="text-[17px] leading-6 font-semibold">{place}</span>
                <span className="text-sm">{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
