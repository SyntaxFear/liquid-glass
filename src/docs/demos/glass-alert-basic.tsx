import { useState } from 'react'

import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

const legs = [
  { from: 'Tbilisi', to: 'Kutaisi', at: 'Fri 8:40' },
  { from: 'Kutaisi', to: 'Batumi', at: 'Sun 14:15' },
]

// The message stands over the trip it is about. Close it: it folds away and the trip moves up into its
// place. Press "Move to 9:55" and it turns into the answer, where it stands.
export default function Demo() {
  const [moved, setMoved] = useState(false)
  return (
    <div className="flex h-72 w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white">
      {moved ? (
        <GlassAlert tone="green" title="You are on the 9:55" dismissible>
          The new ticket is in your inbox. The seat is the same.
        </GlassAlert>
      ) : (
        <GlassAlert tone="orange" title="The 8:40 to Kutaisi is cancelled" dismissible actions={<GlassAlertAction onClick={() => setMoved(true)}>Move to 9:55</GlassAlertAction>}>
          Snow on the Rikoti pass. The next train leaves an hour and a quarter later.
        </GlassAlert>
      )}
      <ul className="rounded-[20px] border border-black/10 bg-white px-4 text-sm dark:border-white/12 dark:bg-[#1c1d20]">
        {legs.map(({ from, to, at }) => (
          <li key={to} className="flex h-12 items-center justify-between gap-4 border-b border-black/10 last:border-0 dark:border-white/15">
            <span className="font-medium">
              {from} to {to}
            </span>
            <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{at === 'Fri 8:40' && moved ? 'Fri 9:55' : at}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
