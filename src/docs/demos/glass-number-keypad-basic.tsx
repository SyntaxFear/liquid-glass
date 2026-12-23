import { useEffect, useState } from 'react'

import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const RIGHT = '2580'

// The PIN is 2580, the four in the middle. The pad and the cells share one text, so it can be pressed,
// typed or pasted. A wrong one turns red and shakes, and a moment later the cells are free again.
export default function Demo() {
  const [pin, setPin] = useState('')
  const [wrong, setWrong] = useState(false)
  const right = pin === RIGHT
  useEffect(() => {
    if (pin.length < 4 || right) return
    const timer = setTimeout(() => setPin(''), 900)
    return () => clearTimeout(timer)
  }, [pin, right])
  const write = (next: string) => {
    setPin(next)
    setWrong(next.length === 4 && next !== RIGHT)
  }
  return (
    <div className="grid w-full max-w-72 justify-items-center gap-5">
      <GlassOtpInput aria-label="PIN" length={4} mask autoComplete="off" value={pin} onValueChange={write} invalid={wrong} success={right} />
      <p role="status" className="text-sm text-neutral-600 dark:text-neutral-400">
        {right ? 'Unlocked' : wrong ? 'Not that one. Try 2580.' : 'The PIN is 2580'}
      </p>
      <GlassNumberKeypad value={pin} onValueChange={write} maxLength={4} />
    </div>
  )
}
