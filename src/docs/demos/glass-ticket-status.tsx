'use client'

import { useState } from 'react'

import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

// As it is read at the gate its code goes, and a word says why: there is nothing left to scan.
export default function Demo() {
  const [used, setUsed] = useState(false)
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6">
      <GlassTicket
        title="Harbour to Hill"
        description="The slow train along the coast"
        details={[
          { label: 'Leaves', value: '08:12' },
          { label: 'Platform', value: '3' },
          { label: 'Coach', value: 'B, 41' },
        ]}
        code="https://coastrail.example/t/7710"
        number="CR-7710"
        status={used ? 'used' : 'valid'}
      />
      <GlassToggle pressed={used} onPressedChange={setUsed}>
        Read at the gate
      </GlassToggle>
    </div>
  )
}
