import { useState } from 'react'

import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const MINUTE = 6e4
const WHO = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Priya Raman', 'Jonas Weber', 'Amara Osei']
const WHAT = ['opened the north gate', 'checked the pumps', 'fed the otters', 'counted the boats', 'locked the shed']
const make = (i: number, time: number): GlassActivityEntry => ({ id: `${i}`, people: [{ name: WHO[i % WHO.length] }], action: WHAT[i % WHAT.length], time })

const now = Date.now()
const BEGIN = Array.from({ length: 6 }, (_, i) => make(5 - i, now - (i + 1) * 40 * MINUTE))

// Press the button a few times: the list you are reading stays where it is, and what is new waits behind the
// glass over it. Press that, and it is there.
export default function Demo() {
  const [items, setItems] = useState(BEGIN)
  const [older, setOlder] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6 py-6">
      <GlassCard className="w-full p-6">
        <GlassActivityFeed
          aria-label="At the harbour"
          size="sm"
          hold
          groupByDay={false}
          items={items}
          onLoadMore={
            older
              ? undefined
              : async () => {
                  await new Promise((done) => setTimeout(done, 700))
                  setItems((all) => [...all, ...[-1, -2, -3].map((i) => ({ ...make(i + 30, now - (5 - i) * 200 * MINUTE), id: `${i}` }))])
                  setOlder(true)
                }
          }
        />
      </GlassCard>
      <GlassButton size="sm" onClick={() => setItems((all) => [make(all.length + 10, Date.now()), ...all])}>
        Somebody does something
      </GlassButton>
    </div>
  )
}
