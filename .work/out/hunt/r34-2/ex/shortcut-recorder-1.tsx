'use client'

import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'

import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

// Press the field, then the keys. What it holds is bound at once: press the shortcut and the count goes up.
export default function Demo() {
  const [keys, setKeys] = useState('mod+shift+k')
  const [times, setTimes] = useState(0)
  useShortcut(keys, () => setTimes((n) => n + 1))
  return (
    <GlassField className="w-full max-w-72">
      <GlassFieldLabel>New note</GlassFieldLabel>
      <GlassShortcutRecorder value={keys} onValueChange={setKeys} className="w-full" />
      <GlassFieldHint>{!keys ? 'No shortcut.' : times ? `Pressed ${times} ${times === 1 ? 'time' : 'times'}.` : 'Press it to try it.'}</GlassFieldHint>
    </GlassField>
  )
}
