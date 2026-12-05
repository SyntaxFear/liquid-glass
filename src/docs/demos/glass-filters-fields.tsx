import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

type Guest = { name: string; from: string; arrives: string; nights: number }

const guests: Guest[] = [
  { name: 'Ana Beridze', from: 'Tbilisi', arrives: '2026-12-27', nights: 3 },
  { name: 'Kofi Mensah', from: 'Accra', arrives: '2026-12-28', nights: 7 },
  { name: 'Priya Nair', from: 'Kochi', arrives: '2026-12-30', nights: 2 },
  { name: 'Omar Haddad', from: 'Amman', arrives: '2027-01-02', nights: 5 },
]
const cities = ['Accra', 'Amman', 'Bogotá', 'Kochi', 'Lagos', 'Lisbon', 'Osaka', 'Porto', 'Tbilisi', 'Zürich']

const fields: GlassFilterField<Guest>[] = [
  // Options with pictures.
  { id: 'name', label: 'Guest', type: 'options', options: guests.map(({ name }) => ({ value: name, label: name, icon: <GlassAvatar size="xs" name={name} aria-hidden /> })) },
  // More than eight: there is a search field over them.
  { id: 'from', label: 'From', type: 'options', operators: ['is', 'is-not'], options: cities.map((city) => ({ value: city, label: city })) },
  // A value that no field of the row has.
  { id: 'leaves', label: 'Leaves', type: 'date', operators: ['before', 'after', 'between'], accessor: ({ arrives, nights }) => new Date(Date.parse(arrives) + nights * 864e5) },
  // One way to compare: it is a word in the chip, and there is no menu for it.
  { id: 'nights', label: 'Stays', type: 'number', operators: ['over'], format: { style: 'unit', unit: 'day', unitDisplay: 'long' } },
]

// Each field says how it is compared. Press + Filter and take “From”: past eight options there is a
// search field. “Leaves” is counted from two fields of the row. Under it is what you are given: keep
// it, put it in the address of the page, or send it to your server.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'leaves', operator: 'after', value: '2026-12-31' }])
  const shown = applyFilters(guests, filters, fields)
  return (
    <div className="flex min-h-[28rem] w-full max-w-lg flex-col gap-4 text-neutral-900 dark:text-white">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={guests.length} />
      <p className="text-[15px] leading-6">{shown.map(({ name }) => name).join(', ') || 'Nobody'}</p>
      <GlassCodeBlock size="sm" lang="json" label="What you are given" code={filters.map((filter) => JSON.stringify(filter)).join('\n') || '[]'} />
    </div>
  )
}
