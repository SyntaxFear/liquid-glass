import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

/** A quay in the evening, in flat colours. */
const Quay = () => (
  <div className="absolute inset-0 bg-[#f6b48f]">
    <span className="absolute top-[18%] left-[58%] size-16 rounded-full bg-[#fff1cf]" />
    <span className="absolute bottom-[24%] left-[6%] h-[46%] w-[17%] rounded-t-lg bg-[#b8503e]" />
    <span className="absolute bottom-[24%] left-[24%] h-[34%] w-[20%] rounded-t-lg bg-[#e9d3b0]" />
    <span className="absolute bottom-[24%] left-[45%] h-[52%] w-[14%] rounded-t-lg bg-[#7d3a4a]" />
    <span className="absolute right-[8%] bottom-[24%] h-[38%] w-[30%] rounded-t-lg bg-[#d97f5b]" />
    <span className="absolute inset-x-0 bottom-0 h-[25%] bg-[#24506e]" />
  </div>
)

// A tile says how many columns and rows it takes. Make the window narrower: the board goes over to two columns and
// then to one, and never leaves a gap.
export default function Demo() {
  return (
    <GlassBentoGrid>
      <GlassBentoTile across={2} down={2} media={<Quay />} title={<h3>The house on the quay</h3>} description="Four rooms over the water, all year round." />
      <GlassBentoTile title={<h3>Tonight</h3>}>
        <div className="flex h-full items-end">
          <GlassProgressCircle aria-label="Rooms taken tonight" value={75} tube={false} />
        </div>
      </GlassBentoTile>
      <GlassBentoTile title={<h3>Rating</h3>}>
        <div className="flex h-full flex-col justify-end">
          <p className="text-[40px] leading-none font-semibold tracking-tight tabular-nums">4.9</p>
          <p className="mt-1 text-sm opacity-70">of 5, from 212 guests</p>
        </div>
      </GlassBentoTile>
      <GlassBentoTile across={2} title={<h3>Bookings</h3>} description="The last twelve weeks">
        <GlassSparkline aria-label="Bookings a week, from 12 up to 31" area data={[12, 14, 13, 17, 16, 20, 19, 23, 22, 27, 26, 31]} className="h-12 w-full" />
      </GlassBentoTile>
    </GlassBentoGrid>
  )
}
