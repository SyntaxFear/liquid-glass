'use client'

import { useState } from 'react'

import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'

const names = 'AB Alberta,BC British Columbia,MB Manitoba,NB New Brunswick,NL Newfoundland and Labrador,NS Nova Scotia,NT Northwest Territories,NU Nunavut,ON Ontario,PE Prince Edward Island,QC Quebec,SK Saskatchewan,YT Yukon'
const PROVINCES = names.split(',').map((one) => ({ value: one.slice(0, 2), label: one.slice(3) }))

/** As it stands on an envelope. */
const lines = ({ line1, line2, city, region, postalCode }: GlassAddress) => [[line2, line1].filter(Boolean).join(', '), [city, region, postalCode].filter(Boolean).join(' ')].filter(Boolean)

const COLS = 13
const ROWS = 15

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// One country is served, so none is asked for, and its provinces are chosen from a list: write `q` or `QC`. What
// is under the fields is the value. Behind them, only the Press demo's fine grid on the page's own colour: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [address, setAddress] = useState<GlassAddress>({ country: 'CA', line1: '85 Harbour Street', line2: 'Unit 4', city: 'Halifax', region: 'NS', postalCode: 'B3J 1S9' })
  return (
    <div className="relative isolate flex min-h-[32rem] w-full max-w-xl flex-col items-center gap-6 pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassAddressInput aria-label="Where to deliver" autoComplete="off" countries={['CA']} regions={{ CA: PROVINCES }} value={address} onValueChange={setAddress} className="max-w-120" />
      <address className="w-full max-w-120 px-4 text-[15px] leading-6 text-neutral-900 not-italic dark:text-white">
        {lines(address).map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </address>
    </div>
  )
}
