import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'

/** Where your server would say whether it is right. Here it is 2468. */
const check = (code: string) => new Promise<boolean>((answer) => setTimeout(() => answer(code === '2468'), 700))

// Over the whole window, with the page itself out of focus behind it. After the slide it asks for a code:
// 2468. Any other shakes, and one tries again.
export default function Demo() {
  const [locked, setLocked] = useState(false)
  return (
    <>
      <GlassButton onClick={() => setLocked(true)}>Lock the page</GlassButton>
      <GlassLockScreen locked={locked} onLockedChange={setLocked} check={check} />
    </>
  )
}
