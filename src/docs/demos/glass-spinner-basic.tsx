import { HugeiconsIcon } from '@hugeicons/react'
import { Tick02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

const files = ['Contract, signed.pdf', 'Kazbegi, day 3.jpg', 'Budget 2027.numbers']

// Eight strokes that fade round beside each file on its way, in the colour of the text; a check takes
// its place. Press the button to send them again.
export default function Demo() {
  const [sent, setSent] = useState(0)
  useEffect(() => {
    if (sent === files.length) return
    const id = setTimeout(() => setSent(sent + 1), sent ? 1400 : 2600)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-7">
      <ul className="w-full text-sm font-medium text-neutral-900 dark:text-white">
        {files.map((name, i) => (
          <li key={name} className="flex h-11 items-center justify-between gap-4 border-b border-black/10 px-1 last:border-0 dark:border-white/15">
            <span className="truncate">{name}</span>
            {i < sent ? <HugeiconsIcon icon={Tick02Icon} aria-label="Sent" className="size-5 text-green-700 dark:text-green-400" /> : <GlassSpinner label={`Sending ${name}`} className="text-neutral-600 dark:text-neutral-400" />}
          </li>
        ))}
      </ul>
      <GlassButton onClick={() => setSent(0)}>Send again</GlassButton>
    </div>
  )
}
