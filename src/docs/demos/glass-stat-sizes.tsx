import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat } from '@/components/liquid-glass/glass-stat'

const minutes = (value: number) => `${Math.floor(value / 60)} min ${value % 60} s`

// One alone, large, with a line of the year beside it. Under it the smaller ones: a figure written by a
// function, one that has not moved, and one there is none of yet.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-9">
      <GlassStat size="lg" label="Guests this year" value={6120} change={0.18} note="from 2025" chart={<GlassSparkline data={[210, 260, 420, 610, 780, 640, 820, 910]} area className="h-14 w-40" />} />
      <div className="flex flex-wrap justify-between gap-6">
        <GlassStat size="sm" label="To first answer" value={258} format={minutes} change={-0.31} goodWhen="down" />
        <GlassStat size="sm" label="Guides" value={24} change={0} note="from May" />
        <GlassStat size="sm" label="Rating" value={null} note="After ten reviews" />
      </div>
    </div>
  )
}
