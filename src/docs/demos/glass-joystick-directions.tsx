import { useEffect, useState } from 'react'

import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'

const COLS = 7
const ROWS = 5

// With `directions={4}` it leans up, down, left or right and nowhere between: here each push goes one field on, and
// goes on for as long as it is held. The small one, 96 px across.
export default function Demo() {
  const [at, setAt] = useState({ col: 3, row: 2 })
  const [way, setWay] = useState({ x: 0, y: 0 })
  const x = Math.sign(way.x)
  const y = Math.sign(way.y)
  useEffect(() => {
    if (!x && !y) return
    const go = () => setAt(({ col, row }) => ({ col: Math.min(COLS - 1, Math.max(0, col + x)), row: Math.min(ROWS - 1, Math.max(0, row - y)) }))
    go()
    const timer = setInterval(go, 250)
    return () => clearInterval(timer)
  }, [x, y])
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
      <div role="img" aria-label={`Column ${at.col + 1}, row ${at.row + 1}`} className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className={`size-7 rounded-full transition-colors duration-150 ${i === at.row * COLS + at.col ? 'bg-[#0088ff] dark:bg-[#0091ff]' : 'bg-black/10 dark:bg-white/10'}`} />
        ))}
      </div>
      <GlassJoystick size="sm" label="Walk" directions={4} deadZone={0.4} onValueChange={setWay} />
    </div>
  )
}
