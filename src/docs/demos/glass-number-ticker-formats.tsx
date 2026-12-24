import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

const number = 'block text-[28px] leading-9 font-semibold tracking-tight text-neutral-900 dark:text-white'

// Each is written as it will be at the end: the unit, the sign and the point stand still, and only digits
// roll. The last one counts down, from the hours it took to the hours it takes.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <dl key={turn} className="grid w-full grid-cols-2 gap-x-8 gap-y-6 text-sm text-neutral-600 dark:text-neutral-400">
        {[
          { name: 'Shared with partners', ticker: <GlassNumberTicker value={1284000} compact format={{ style: 'currency', currency: 'EUR' }} /> },
          { name: 'Would come again', ticker: <GlassNumberTicker value={0.986} from={0.5} format={{ style: 'percent', minimumFractionDigits: 1 }} /> },
          { name: 'Rating of guides', ticker: <GlassNumberTicker value={4.92} suffix=" of 5" /> },
          { name: 'To plan a trip', ticker: <GlassNumberTicker value={12} from={48} format={{ style: 'unit', unit: 'hour', unitDisplay: 'long' }} /> },
        ].map(({ name, ticker }) => (
          <div key={name} className="flex flex-col-reverse">
            <dt>{name}</dt>
            <dd className={number}>{ticker}</dd>
          </div>
        ))}
      </dl>
      <GlassButton size="sm" onClick={() => setTurn(turn + 1)}>Count again</GlassButton>
    </div>
  )
}
