import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const all = [
  { id: 'hut', name: 'Hut on the glacier', note: '2 nights · $120' },
  { id: 'jeep', name: 'Jeep to Stepantsminda', note: 'Friday, 06:00 · $80' },
  { id: 'guide', name: 'Guide, Ana Beridze', note: '3 days · $300' },
]

/** Takes a booking back. The first try for the guide fails, as a server sometimes does. */
let tries = 0
const cancel = (id: string) => new Promise<void>((done, fail) => setTimeout(() => (id === 'guide' && !tries++ ? fail(new Error('No answer')) : done()), 1000))

// Every row has the question on a button of its own (`asChild`), and it opens beside it, lined up with
// the row's end. While the promise runs neither answer can be pressed. Remove the guide: the first try
// fails, and the question says so and stays; the second works.
export default function Demo() {
  const [bookings, setBookings] = useState(all)
  return (
    <div className="flex min-h-[18rem] w-full max-w-md flex-col items-center gap-4">
      <GlassPanel className="w-full overflow-clip">
        {bookings.length > 0 ? (
          <GlassItemGroup variant="bare" aria-label="Bookings">
            {bookings.map(({ id, name, note }) => (
              <GlassItem
                key={id}
                title={name}
                description={note}
                actions={
                  <GlassPopconfirm
                    asChild
                    align="end"
                    tone="red"
                    title={`Remove “${name}”?`}
                    description="The place goes back on sale."
                    confirmLabel="Remove"
                    cancelLabel="Keep"
                    pendingLabel="Removing"
                    onConfirm={async () => {
                      await cancel(id)
                      setBookings((rows) => rows.filter((row) => row.id !== id))
                    }}
                  >
                    <GlassSoftButton variant="bare" iconOnly aria-label={`Remove ${name}`} className="data-open:opacity-100">
                      <HugeiconsIcon icon={Delete02Icon} />
                    </GlassSoftButton>
                  </GlassPopconfirm>
                }
              />
            ))}
          </GlassItemGroup>
        ) : (
          <GlassEmptyState size="sm" title="Nothing is booked" />
        )}
      </GlassPanel>
      {bookings.length < all.length && (
        <GlassButton size="sm" onClick={() => setBookings(all)}>
          Put them back
        </GlassButton>
      )}
    </div>
  )
}
