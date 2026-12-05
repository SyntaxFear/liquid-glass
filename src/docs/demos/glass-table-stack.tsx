import { useState } from 'react'

import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const legs = [
  { leg: 'Tbilisi to Kutaisi', by: 'Train, 5 h 20', leaves: '09:00', price: '$9' },
  { leg: 'Kutaisi to Mestia', by: 'Minibus, 4 h 30', leaves: '15:15', price: '$18' },
  { leg: 'Mestia to Ushguli', by: 'Jeep, 2 h', leaves: '08:30', price: '$74' },
]

// In a place narrower than 520 px every row is a card on the one pane, and each cell stands on a line beside the name
// of its column (`label`). Choose Page and it is a table again. It is the place that counts, not the
// window: a narrow panel on a wide screen does the same.
export default function Demo() {
  const [place, setPlace] = useState('phone')
  return (
    <div className="flex min-h-[35rem] w-full flex-col items-center gap-6">
      <GlassTabs
        aria-label="The place it stands in"
        value={place}
        onValueChange={setPlace}
        options={[
          { value: 'page', label: 'Page' },
          { value: 'phone', label: 'Phone' },
        ]}
      />
      <div className={place === 'page' ? 'w-full max-w-xl' : 'w-full max-w-80'}>
        <GlassTable stack aria-label="The way to Ushguli">
          <GlassTableHeader>
            <GlassTableRow>
              <GlassTableHead>Leg</GlassTableHead>
              <GlassTableHead>By</GlassTableHead>
              <GlassTableHead numeric>Leaves</GlassTableHead>
              <GlassTableHead numeric>Price</GlassTableHead>
            </GlassTableRow>
          </GlassTableHeader>
          <GlassTableBody>
            {legs.map(({ leg, by, leaves, price }) => (
              <GlassTableRow key={leg}>
                <GlassTableCell className="font-medium">{leg}</GlassTableCell>
                <GlassTableCell label="By">{by}</GlassTableCell>
                <GlassTableCell label="Leaves" numeric>
                  {leaves}
                </GlassTableCell>
                <GlassTableCell label="Price" numeric>
                  {price}
                </GlassTableCell>
              </GlassTableRow>
            ))}
          </GlassTableBody>
        </GlassTable>
      </div>
    </div>
  )
}
