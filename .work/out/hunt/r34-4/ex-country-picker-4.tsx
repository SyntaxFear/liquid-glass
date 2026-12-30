'use client'

import { useState } from 'react'

import { useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

// The same countries in a Multi Select: each one that is chosen stands in the field as a chip with its flag.
export default function Demo() {
  const [been, setBeen] = useState(['GE', 'JP'])
  const countries = useCountryOptions({ chosen: been, suggested: ['GE', 'TR', 'AM', 'AZ'], suggestedLabel: 'Nearby' })
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassField name="visited" className="w-80">
        <GlassFieldLabel>Countries you have been to</GlassFieldLabel>
        <GlassMultiSelect {...countries} value={been} onValueChange={setBeen} empty="No country found" className="w-full" />
      </GlassField>
    </div>
  )
}
