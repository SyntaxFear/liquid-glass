import { useState } from 'react'

import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

// A sum beside a field: what comes out goes in as = is pressed, and never less than 0.
export default function Demo() {
  const [price, setPrice] = useState<number | null>(1290)
  return (
    <GlassField className="w-full max-w-72">
      <GlassFieldLabel>Price per night</GlassFieldLabel>
      <div className="flex items-center gap-2">
        <GlassNumberInput value={price} onValueChange={setPrice} min={0} className="min-w-0 flex-1" />
        <GlassPopover>
          <GlassPopoverTrigger className="h-10 px-4">Work out</GlassPopoverTrigger>
          <GlassPopoverContent aria-label="Work out the price">
            <GlassCalculator size="sm" className="w-full" defaultValue={price ?? 0} onResult={(result) => setPrice(Math.max(0, result))} />
          </GlassPopoverContent>
        </GlassPopover>
      </div>
    </GlassField>
  )
}
