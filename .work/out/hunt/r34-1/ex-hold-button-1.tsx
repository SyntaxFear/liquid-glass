'use client'

import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

/** A request that fails, as one does on a train. */
const fail = () => new Promise((_, no) => setTimeout(() => no(new Error('Offline')), 900))

// On a panel the button is `soft`. The second one's request fails: the fill runs back, the button
// shakes, and it says what happened until it is held again.
export default function Demo() {
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-5 p-6 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold">Leave the island</p>
          <p className="opacity-70">The others keep the map.</p>
        </div>
        <GlassHoldButton variant="soft" successLabel="You have left" resetAfter={2000} onConfirm={() => {}}>
          Hold to leave
        </GlassHoldButton>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold">Erase the log</p>
          <p className="opacity-70">Every entry, for good.</p>
        </div>
        <GlassHoldButton variant="soft" pendingLabel="Erasing" errorLabel="Not erased" onConfirm={fail}>
          Hold to erase
        </GlassHoldButton>
      </div>
    </GlassPanel>
  )
}
