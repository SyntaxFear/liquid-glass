import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const tones = ['green', 'blue', 'orange', 'red', 'neutral'] as const
const word = { green: 'On time', blue: 'Boarding', orange: 'Late', red: 'Cancelled', neutral: 'Not today' }
const trains = [
  { to: 'Batumi', week: ['green', 'green', 'orange', 'green', 'red', 'green', 'blue'] },
  { to: 'Zugdidi', week: ['green', 'orange', 'orange', 'green', 'green', 'neutral', 'neutral'] },
  { to: 'Gori', week: ['green', 'green', 'green', 'green', 'green', 'green', 'green'] },
] as const

// Dots without their words, close together: with `shapes` each tone has a form as well, so the week reads
// without its colours too. A screen reader hears the word of each. Under them the three sizes of the key.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 text-neutral-900 dark:text-white">
      <ul className="flex flex-col gap-3 text-sm">
        {trains.map(({ to, week }) => (
          <li key={to} className="flex items-center justify-between">
            <span className="font-medium">{to}</span>
            <span className="flex gap-5">
              {week.map((tone, day) => (
                <GlassStatusDot key={day} size="lg" shapes tone={tone} label={word[tone]} showLabel={false} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-black/10 pt-5 dark:border-white/15">
        {tones.map((tone) => (
          <GlassStatusDot key={tone} size="sm" shapes tone={tone} label={word[tone]} className="text-neutral-600 dark:text-neutral-400" />
        ))}
      </div>
    </div>
  )
}
