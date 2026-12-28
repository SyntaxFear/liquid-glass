import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${(seconds % 60).toFixed(1).padStart(4, '0')}`

// Round the lake: the shortest time is first, and is written as a time. Two were as fast as each other, and share a
// place; one is still on the way.
export default function Demo() {
  return (
    <GlassCard className="w-full max-w-md p-3 pt-5">
      <h3 className="px-4 pb-2 text-[17px] leading-6 font-semibold">Round the lake</h3>
      <GlassLeaderboard
        aria-label="Round the lake"
        variant="bare"
        goodWhen="down"
        format={time}
        items={[
          { id: '1', name: 'Kwame Mensah', description: 'Harbour', score: 1121.4, change: 1 },
          { id: '2', name: 'Priya Raman', description: 'North side', score: 1098.2, change: 3 },
          { id: '3', name: 'Jonas Weber', description: 'Harbour', score: 1121.4, change: -2 },
          { id: '4', name: 'Amara Osei', description: 'Old mill', score: 1187, change: 0 },
          { id: '5', name: 'Tomás Oliveira', description: 'Old mill', score: null },
        ]}
      />
    </GlassCard>
  )
}
