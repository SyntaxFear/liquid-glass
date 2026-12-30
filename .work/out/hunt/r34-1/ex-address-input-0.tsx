'use client'

import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'

// [country, street, postal code, city, region]
const KNOWN = [
  ['US', '548 Market Street', '94104', 'San Francisco', 'CA'],
  ['US', '1200 Market Street', '94102', 'San Francisco', 'CA'],
  ['US', '233 Marcy Avenue', '11211', 'Brooklyn', 'NY'],
  ['US', '18 Marlborough Street', '02116', 'Boston', 'MA'],
  ['US', '77 Harbour Lane', '98101', 'Seattle', 'WA'],
  ['FR', '14 rue du Marché', '69001', 'Lyon', ''],
  ['FR', '3 quai de la Marine', '13002', 'Marseille', ''],
  ['DE', 'Marktstraße 21', '80331', 'München', ''],
  ['DE', 'Hafenstraße 9', '20359', 'Hamburg', ''],
  ['GB', '12 Market Place', 'BS1 5TR', 'Bristol', ''],
  ['GB', '40 Marine Parade', 'BN2 1TL', 'Brighton', ''],
  ['JP', 'Marunouchi 1-9', '100-0005', 'Chiyoda', 'Tokyo'],
]

/** Your service: here it takes a third of a second, and knows a few streets. */
const find = async (query: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => {
  await new Promise((done) => setTimeout(done, 350))
  signal.throwIfAborted()
  const words = query.toLowerCase().split(/\s+/)
  return KNOWN.filter(([code, ...rest]) => (!country || code === country) && words.every((word) => rest.join(' ').toLowerCase().includes(word))).map(([code, line1, postalCode, city, region]) => {
    const address: Partial<GlassAddress> = { country: code, line1, city, region, postalCode }
    return { value: `${line1}, ${city}`, label: line1, description: [city, region, postalCode].filter(Boolean).join(', '), address }
  })
}

const COLS = 13
const ROWS = 15

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write `mar` as the street and choose one: the city, the state and the ZIP code are filled in, and each can still
// be changed. Then choose France or Japan as the country: the fields are the ones an address has there, in that
// order, under the names they have there. Behind them, only the Press demo's fine grid on the page's own colour:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[36rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassAddressInput aria-label="Shipping address" autoComplete="off" loadOptions={find} defaultValue={{ country: 'US' }} suggested={['US', 'GB', 'FR', 'DE', 'JP']} className="max-w-120" />
    </div>
  )
}
