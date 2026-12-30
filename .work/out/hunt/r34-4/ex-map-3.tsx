'use client'

import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMap, type GlassMapPlace, type GlassMapTile } from '@/components/liquid-glass/glass-map'

// A town that is nowhere, drawn here, so that this page asks no server for a map. In your app `tiles` is an address:
// tiles="https://tiles.example.com/{z}/{x}/{y}{r}.png"
const HARBOUR = { x: 1712674, y: 1614902 }
const LAND = 'M-560-90C-520-330-260-420-20-400S480-380 580-160 520 250 300 340-180 420-380 300-600 110-560-90z'
const PARKS = 'M-330-250h170l30 90-60 70h-160zM150 90l130-20 40 110-90 80-100-40z'
const WATER = 'M-60-410C-90-280 20-220-10-100S-120 60-60 170 40 280 20 400'
const STREETS = 'M-480-40H-20M-20-40H520M-420 80H430M-360 190H330M-300-130H450M-200-330V330M-90-360V350M90-370V350M210-350V300M330-300V260M-330-60V240'
const ROADS = 'M-540-90C-300-60-120-40 0 20S380 100 560 60M-150 380C-110 200 40 60 130-60S260-280 270-370'

function town({ z, x, y, dark }: GlassMapTile) {
  // (A tile is a window on one drawing: the same lines at every zoom, always sharp.)
  const side = 256 * 2 ** (14 - z)
  const [sea, land, park, street, road] = dark ? ['#16222e', '#26282c', '#22352a', '#34373d', '#4a4e57'] : ['#a9d3ec', '#f3f1ec', '#cfe6c3', '#ffffff', '#fbd98a']
  const line = (d: string, color: string, width: number) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="${x * side - HARBOUR.x} ${y * side - HARBOUR.y} ${side} ${side}"><path fill="${sea}" d="M-9e6-9e6H9e6V9e6H-9e6z"/><path fill="${land}" d="${LAND}"/><path fill="${park}" d="${PARKS}"/>${line(STREETS, street, 7)}${line(WATER, sea, 22)}${line(ROADS, road, 13)}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const stays: (GlassMapPlace & { id: string; price: string })[] = [
  { id: 'lantern', label: 'Lantern Hotel', lat: 38.2027, lng: -32.982, price: '€84' },
  { id: 'pier', label: 'Pier House', lat: 38.2193, lng: -32.9966, price: '€112' },
  { id: 'garden', label: 'Garden Rooms', lat: 38.2105, lng: -33.0232, price: '€66' },
  { id: 'mill', label: 'The Mill', lat: 38.1899, lng: -33.0265, price: '€95' },
]

// The list and the map have one choice between them. A place chosen in the list is brought to where it is seen,
// and one that is pressed on the map is chosen in the list.
export default function Demo() {
  const [chosen, setChosen] = useState<string | null>('lantern')
  return (
    <div className="flex w-full max-w-3xl flex-col gap-4 sm:flex-row">
      <GlassListbox
        aria-label="Places to stay"
        options={stays.map(({ id, label, price }) => ({ value: id, label, trailing: price }))}
        value={chosen ?? ''}
        onValueChange={(value) => setChosen(value)}
        className="w-full sm:w-60"
      />
      <GlassMap aria-label="Places to stay" tiles={town} minZoom={11} maxZoom={18} places={stays.map((stay) => ({ ...stay, detail: `${stay.price} a night` }))} selected={chosen} onSelectedChange={setChosen} className="h-80 sm:flex-1" />
    </div>
  )
}
