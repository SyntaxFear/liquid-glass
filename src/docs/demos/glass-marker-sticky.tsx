import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const days = [
  { day: 'Friday', walks: ['Mestia to Zhabeshi, 16 km', 'Supper at Lali’s', 'Zhabeshi to the lift, 3 km', 'Last bus at 18:40'] },
  { day: 'Saturday', walks: ['Over the pass to Adishi, 11 km', 'The river: go before noon', 'Tea at the tower', 'Adishi to the glacier, 6 km'] },
  { day: 'Sunday', walks: ['Down to Iprali, 18 km', 'Lunch at the bridge', 'Iprali to Ushguli, 12 km', 'The jeep leaves at 17:00'] },
]

// Any list has days, letters, places. Each stands in a section of its own, so its pill stays at the top for
// as long as that section goes by, and leaves with it. Nothing here runs: it is CSS.
export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-[20px] border border-black/10 bg-white text-[15px] leading-5 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassScrollArea aria-label="The walk" edges="none" className="h-72 rounded-[19px]" contentClassName="px-5 pb-4">
        {days.map(({ day, walks }) => (
          <section key={day} aria-label={day}>
            <GlassMarker sticky className="my-3">
              {day}
            </GlassMarker>
            <ul>
              {walks.map((walk) => (
                <li key={walk} className="flex h-12 items-center border-t border-black/10 first:border-0 dark:border-white/12">
                  {walk}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </GlassScrollArea>
    </div>
  )
}
