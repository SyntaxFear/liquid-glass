import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const days = [
  { day: 'Friday', plan: 'Ferry at 09:10, lunch on the island' },
  { day: 'Saturday', plan: 'Market, then the old harbour' },
  { day: 'Sunday', plan: 'Nothing before eleven' },
  { day: 'Monday', plan: 'Bus to the airport at 14:30' },
]
const notes = ['Bring cash: the small boats take no cards.', 'The bakery behind the mosque opens at six.', 'Ask Elif for the key of the boathouse.', 'Umbrella. It rained every June so far.']

const heading = 'text-[13px] font-medium opacity-70'

// Panels in a panel: a column beside two that lie one over the other. Take hold where the two lines meet,
// and both move. The sizes are remembered (`storageKey`): move the lines and load the page again.
export default function Demo() {
  return (
    <GlassPanel className="h-96 w-full max-w-2xl text-sm leading-5">
      <GlassResizablePanels storageKey="trip-panels">
        <GlassResizablePanel defaultSize={34} minSize={24} maxSize={60}>
          <GlassScrollArea aria-label="Days" className="h-full rounded-s-[20px]" contentClassName="flex flex-col gap-4 p-4">
            <h3 className={heading}>Days</h3>
            {days.map(({ day, plan }) => (
              <div key={day}>
                <p className="font-medium">{day}</p>
                <p className="opacity-70">{plan}</p>
              </div>
            ))}
          </GlassScrollArea>
        </GlassResizablePanel>
        <GlassResizableHandle label="Resize the days" />
        <GlassResizablePanel>
          <GlassResizablePanels orientation="vertical" storageKey="trip-panels-side">
            <GlassResizablePanel defaultSize={56} minSize={30} className="relative rounded-se-[20px] bg-[#bfe0ea] dark:bg-[#23414d]">
              {/* (Flat shapes where you would have a map.) */}
              <svg role="img" aria-label="A map of the islands" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" className="size-full rounded-[inherit]">
                <path className="fill-[#e9e2c8] dark:fill-[#4a4a3a]" d="M0 0h52c4 8-6 13-16 14S14 26 0 24zM70 34c8-6 24-4 26 4s-10 13-20 12-14-10-6-16zM24 52c6-4 16-2 17 4s-8 9-14 8-9-8-3-12z" />
                <path className="fill-[#a9c48f] dark:fill-[#3c5a3a]" d="M6 4h22c2 5-4 8-10 8S5 10 6 4zm72 32c5-2 11 0 11 4s-7 6-11 5-5-7 0-9z" />
                <path className="fill-none stroke-[#1e6ef4] dark:stroke-[#7fb0ff]" strokeWidth="1.200" strokeDasharray="3 2.500" d="M34 13c8 12 24 14 36 24M34 13c-6 14-8 26-2 38" />
                <g className="fill-[#1e6ef4] dark:fill-[#7fb0ff]">
                  <circle cx="34" cy="13" r="2" />
                  <circle cx="71" cy="38" r="2" />
                  <circle cx="32" cy="51" r="2" />
                </g>
              </svg>
            </GlassResizablePanel>
            <GlassResizableHandle label="Resize the map" />
            <GlassResizablePanel minSize={20}>
              <GlassScrollArea aria-label="Notes" className="h-full rounded-ee-[20px]" contentClassName="flex flex-col gap-2 p-4">
                <h3 className={heading}>Notes</h3>
                {notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </GlassScrollArea>
            </GlassResizablePanel>
          </GlassResizablePanels>
        </GlassResizablePanel>
      </GlassResizablePanels>
    </GlassPanel>
  )
}
