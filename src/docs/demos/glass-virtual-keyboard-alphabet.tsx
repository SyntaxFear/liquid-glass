import { useState } from 'react'

import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVirtualKeyboard, type GlassVirtualKeyboardProps } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const LAYOUTS: Record<string, GlassVirtualKeyboardProps['layout']> = {
  Greek: { rows: ['άέήίόύώ', 'ςερτυθιοπ', 'ασδφγηξκλ', 'ζχψωβνμ'] },
  // Georgian has no capitals: Shift has the letters that share a key.
  Georgian: { rows: ['ქწერტყუიოპ', 'ასდფგჰჯკლ', 'ზხცვბნმ'], shifted: ['ქჭეღთყუიოპ', 'აშდფგჰჟკლ', 'ძხჩვბნმ'] },
  French: 'azerty',
}

// Another alphabet is three rows of letters, or four with their accents. The keys share the width, however many there are.
export default function Demo() {
  const [name, setName] = useState('Greek')
  return (
    <div className="grid w-full max-w-160 justify-items-center gap-4">
      <GlassToggleGroup aria-label="Alphabet" value={name} onValueChange={(next) => next && setName(next)}>
        {Object.keys(LAYOUTS).map((one) => (
          <GlassToggleGroupItem key={one} value={one}>
            {one}
          </GlassToggleGroupItem>
        ))}
      </GlassToggleGroup>
      <GlassInput aria-label="Name" inputMode="none" className="w-full" />
      <GlassVirtualKeyboard layout={LAYOUTS[name]} className="w-full" />
    </div>
  )
}
