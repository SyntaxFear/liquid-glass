import { useEffect, useState } from 'react'

import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'

// Plug it in: the bolt springs onto the battery, the red goes, and the charge runs up. Unplug it and it runs down
// again. The number rolls with it.
export default function Demo() {
  const [charging, setCharging] = useState(false)
  const [level, setLevel] = useState(18)
  useEffect(() => {
    if (level === (charging ? 100 : 18)) return
    const id = setTimeout(() => setLevel(charging ? Math.min(100, level + 6) : Math.max(18, level - 4)), 800)
    return () => clearTimeout(id)
  }, [charging, level])
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassBattery size="lg" value={level} charging={charging} label={charging ? (level === 100 ? 'Charged' : 'Charging') : 'On battery'} />
      <GlassButton onClick={() => setCharging(!charging)}>{charging ? 'Unplug' : 'Plug in'}</GlassButton>
    </div>
  )
}
