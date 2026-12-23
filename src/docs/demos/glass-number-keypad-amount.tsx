import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'

// An amount: no zero in front, one point, two places. Hold the last key and it runs back.
export default function Demo() {
  const [amount, setAmount] = useState('24.5')
  return (
    <div className="grid w-full max-w-72 gap-5">
      <output className={`text-center text-5xl font-semibold tracking-tight tabular-nums ${amount ? 'text-neutral-900 dark:text-white' : 'text-neutral-400 dark:text-neutral-600'}`}>${amount || '0'}</output>
      <GlassNumberKeypad type="decimal" maxLength={5} value={amount} onValueChange={setAmount} labels={{ pad: 'Amount' }} />
      <GlassButton material="tinted" size="lg" className="w-full bg-[#0088ff] text-white dark:bg-[#0091ff]" disabled={!Number(amount)} onClick={() => new Promise<void>((done) => setTimeout(done, 900))}>
        Send
      </GlassButton>
    </div>
  )
}
