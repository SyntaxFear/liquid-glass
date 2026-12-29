import { useState } from 'react'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
export function Far() {
  const [cities, set] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo' }, { timeZone: 'Asia/Kolkata' }])
  return <main><GlassButton onClick={() => {}}>Top</GlassButton><div className="h-[1200px]" /><GlassWorldClock aria-label="Offices" cities={cities} onRemove={(c) => set((a) => a.filter((x) => x !== c))} /><div className="h-[900px]" /></main>
}
