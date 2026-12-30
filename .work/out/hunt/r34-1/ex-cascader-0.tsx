'use client'

import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

/** "Portugal: Braga, Lisbon" as an option with two in it. */
const country = (line: string): GlassCascaderOption => {
  const [name, cities] = line.split(': ')
  return { value: name, label: name, children: cities.split(', ').map((city) => ({ value: city, label: city })) }
}

const places: GlassCascaderOption[] = [
  { value: 'africa', label: 'Africa', children: ['Kenya: Kisumu, Mombasa, Nairobi', 'Morocco: Fez, Marrakesh, Rabat, Tangier', 'Senegal: Dakar, Saint-Louis'].map(country) },
  { value: 'americas', label: 'Americas', children: ['Canada: Montreal, Toronto, Vancouver', 'Chile: Santiago, Valparaíso', 'Mexico: Guadalajara, Mexico City, Oaxaca'].map(country) },
  { value: 'asia', label: 'Asia', children: ['India: Chennai, Jaipur, Mumbai', 'Japan: Kyoto, Osaka, Sapporo, Tokyo', 'Vietnam: Da Nang, Hanoi, Hue'].map(country) },
  { value: 'europe', label: 'Europe', children: ['Georgia: Batumi, Kutaisi, Tbilisi', 'Norway: Bergen, Oslo, Tromsø', 'Portugal: Braga, Coimbra, Faro, Lisbon, Porto', 'Spain: Bilbao, Madrid, Seville'].map(country) },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and the lists swell out of it, open at Lisbon. A press on Asia folds the two beside it into
// its own; a press on a city chooses it, and the lists go back into the field. By the keys: up and down in a
// list, right into the next and left back out.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8 sm:justify-start">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="place" className="w-72">
        <GlassFieldLabel>Where from</GlassFieldLabel>
        <GlassCascader size="lg" options={places} defaultValue={['europe', 'Portugal', 'Lisbon']} placeholder="Choose a place" className="w-full" />
      </GlassField>
    </div>
  )
}
