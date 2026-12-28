// A page that keeps the wrong code in the field, as most do.
import { useState } from 'react'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

export const Wrong = () => {
  const [code, setCode] = useState('')
  const [wrong, setWrong] = useState(false)
  return (
    <div className="grid gap-4 p-5">
      <GlassOtpInput aria-label="Code" length={4} value={code} invalid={wrong} onValueChange={(next) => (setCode(next), setWrong(false))} onComplete={(done) => setWrong(done !== '9876')} />
      <output>{code + (wrong ? ' wrong' : '')}</output>
      <button type="button">Elsewhere</button>
    </div>
  )
}
