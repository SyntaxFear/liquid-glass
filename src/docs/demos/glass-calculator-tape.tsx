import { useState } from 'react'

import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'

// Every result with the sum it came from, the newest at the bottom.
export default function Demo() {
  const [tape, setTape] = useState([
    { id: 0, sum: '3 × 48', result: 144 },
    { id: 1, sum: '144 + 12.5', result: 156.5 },
  ])
  return (
    <div className="grid w-full max-w-60 gap-5">
      <ol className="grid gap-1 px-4 text-sm tabular-nums">
        {tape.map((line) => (
          <li key={line.id} className="flex justify-between gap-4">
            <span className="min-w-0 truncate text-neutral-600 dark:text-neutral-400">{line.sum}</span>
            <span className="shrink-0 font-semibold">{line.result.toLocaleString('en')}</span>
          </li>
        ))}
      </ol>
      <GlassCalculator size="sm" defaultValue={156.5} onResult={(result, sum) => setTape((was) => [...was, { id: was.at(-1)!.id + 1, sum, result }].slice(-4))} />
    </div>
  )
}
