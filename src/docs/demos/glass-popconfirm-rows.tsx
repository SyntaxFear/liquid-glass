import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'

import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'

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
      <ul className="w-full divide-y divide-black/8 rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:divide-white/10 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
        {bookings.map(({ id, name, note }) => (
          <li key={id} className="flex items-center gap-3 py-2.5 ps-4 pe-2.5">
            <span className="min-w-0 flex-1 text-sm leading-5">
              <span className="block truncate font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{note}</span>
            </span>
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
              <button
                type="button"
                aria-label={`Remove ${name}`}
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-neutral-600 outline-none hover:bg-black/5 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-[#3291FF] data-[open]:bg-black/8 data-[open]:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/8 dark:hover:text-white dark:data-[open]:bg-white/12 dark:data-[open]:text-white [&_svg]:size-[18px]"
              >
                <HugeiconsIcon icon={Delete02Icon} />
              </button>
            </GlassPopconfirm>
          </li>
        ))}
        {bookings.length === 0 && <li className="px-4 py-6 text-center text-sm text-neutral-600 dark:text-neutral-400">Nothing is booked.</li>}
      </ul>
      {bookings.length < all.length && (
        <button
          type="button"
          onClick={() => setBookings(all)}
          className="cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium text-neutral-600 outline-none hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-[#3291FF] dark:text-neutral-400 dark:hover:text-white"
        >
          Put them back
        </button>
      )}
    </div>
  )
}
