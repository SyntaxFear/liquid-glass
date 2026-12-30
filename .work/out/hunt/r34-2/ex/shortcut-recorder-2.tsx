'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

const ACTIONS = ['Search', 'New note', 'Share']

// A page of shortcuts. One that another action has is refused, and the field says whose it is.
export default function Demo() {
  const [bound, setBound] = useState<Record<string, string>>({ Search: 'mod+k', 'New note': 'alt+n', Share: '' })
  return (
    <GlassPanel className="w-full max-w-md p-5">
      <ul className="grid gap-3">
        {ACTIONS.map((action) => (
          <li key={action} className="flex items-center justify-between gap-4">
            <span className="min-w-0 text-[15px] font-medium">{action}</span>
            <GlassShortcutRecorder
              aria-label={action}
              className="w-44 shrink-0 sm:w-56"
              placeholder="None"
              value={bound[action]}
              onValueChange={(keys) => setBound((was) => ({ ...was, [action]: keys }))}
              refuse={(keys) => {
                const other = ACTIONS.find((one) => one !== action && bound[one] === keys)
                return other && `Used by ${other}`
              }}
            />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
