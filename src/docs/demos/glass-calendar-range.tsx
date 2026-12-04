import { useState } from 'react'

import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'

// Press the first day, then the last: a band stretches from the one to the pointer, over the end of a
// week and of a month, and its two ends are discs. Two nights at least (`minDays={3}` counts both ends),
// and never over a night that is taken. On a phone the months stand one under the other.
export default function Demo() {
  const [stay, setStay] = useState<[string, string] | null>(['2027-05-27', '2027-06-02'])
  return <GlassCalendar mode="range" months={2} aria-label="Your stay" value={stay} onValueChange={setStay} minDays={3} unavailable={[{ from: '2027-05-11', to: '2027-05-14' }, '2027-06-19']} />
}
