import { addDays, weekday } from '@ui-sdk/react/date'
import { useMemo, useState } from 'react'

import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { useToday } from '@/components/liquid-glass/glass-dates'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const TIMES = ['09:00', '09:30', '10:00', '10:30', '11:30', '13:00', '13:30', '14:00', '15:30', '16:00', '17:30', '18:00']
/** Free times for five weeks from tomorrow: none at the weekend, and not the same ones every day. */
const freeFrom = (today: string) =>
  Array.from({ length: 35 }, (_, i) => addDays(today, i + 1))
    .filter((day) => weekday(day) % 6 !== 0)
    .flatMap((day, i) => TIMES.filter((_, t) => (i * 5 + t * 3) % 4 !== 0).map((time) => `${day}T${time}`))

// Press a day that is not struck through: its times come beside it. Press one of them and it is chosen; turn to
// another day and a blue dot stays under the first. With the keys, the arrows go through the days, and
// after Tab through the times.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const today = useToday()
  const slots = useMemo(() => (today ? freeFrom(today) : []), [today])
  const [slot, setSlot] = useState<string | null>(null)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassBookingSlots aria-label="Visit" loading={!today} slots={slots} value={slot} onValueChange={setSlot} />
    </div>
  )
}
