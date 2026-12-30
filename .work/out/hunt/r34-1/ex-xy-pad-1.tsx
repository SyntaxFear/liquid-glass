'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const CENTER = { x: 0, y: 0 }
const side = (minus: string, plus: string) => (value: number) => (value ? `${Math.abs(value)} ${value < 0 ? minus : plus}` : 'Center')

// Where in the car the music plays. Both ranges go through zero, so the lines begin there. `format` says a value in
// words, over the field and to a screen reader. `onValueCommit` runs once the drop is let go: the moment to save.
export default function Demo() {
  const [sound, setSound] = useState({ x: -4, y: 3 })
  const [saved, setSaved] = useState(sound)
  return (
    <div className="flex w-72 max-w-full flex-col items-center gap-4">
      <GlassXYPad
        aria-label="Speakers"
        className="w-full"
        value={sound}
        defaultValue={CENTER}
        onValueChange={setSound}
        onValueCommit={setSaved}
        x={{ label: 'Balance', min: -10, max: 10, format: side('left', 'right') }}
        y={{ label: 'Fade', min: -10, max: 10, format: side('back', 'front') }}
      />
      <GlassButton
        size="sm"
        disabled={!saved.x && !saved.y}
        onClick={() => {
          setSound(CENTER)
          setSaved(CENTER)
        }}
      >
        Center
      </GlassButton>
    </div>
  )
}
