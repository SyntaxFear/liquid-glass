import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Glyph, TONE } from '@/components/liquid-glass/glass-parts'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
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
      <GlassPanel className="w-full px-4 text-sm font-medium">
        <ul>
          {files.map((name, i) => (
            <li key={name} className="flex h-11 items-center justify-between gap-4 border-b border-current/15 last:border-0">
              <span className="truncate">{name}</span>
              {i < sent ? (
                <span className={TONE.green.text}>
                  <Glyph name="check" className="size-5" />
                  <span className="sr-only">Sent</span>
                </span>
              ) : (
                <GlassSpinner label={`Sending ${name}`} className="opacity-70" />
              )}
            </li>
          ))}
        </ul>
      </GlassPanel>
      <GlassButton size="sm" onClick={() => setSent(0)}>Send again</GlassButton>
    </div>
  )
}
