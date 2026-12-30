'use client'

import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

const DISKS = {
  before: { Photos: 214, Films: 168, Apps: 96, System: 42, Music: 38, Mail: 21, 'Old backups': 130, Bin: 54, Notes: 2 },
  after: { Photos: 214, Films: 40, Apps: 71, System: 42, Music: 38, Mail: 12, Notes: 2 },
}

// Without groups it is one colour, for the area says it all. Change to the other state: every tile goes to its
// new place and size, and one that is gone leaves its room to the rest.
export default function Demo() {
  const [at, setAt] = useState<'before' | 'after'>('before')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">What fills the disk</h3>
        <GlassTabs
          aria-label="State"
          size="sm"
          value={at}
          onValueChange={setAt}
          options={[
            { value: 'before', label: 'Before' },
            { value: 'after', label: 'After tidying' },
          ]}
        />
      </div>
      <GlassTreemap aria-label="What fills the disk" height={260} tone="teal" data={Object.entries(DISKS[at]).map(([label, value]) => ({ label, value }))} ofAllLabel="Of what is used" format={{ style: 'unit', unit: 'gigabyte' }} />
    </div>
  )
}
