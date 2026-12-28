import { useState } from 'react'

import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'

/** A flat picture where you would have a photo. */
const street = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 160 120"><path fill="#a9d6e5" d="M0 0h160v120H0z"/><path fill="#fdf6ea" d="M18 22a8 8 0 0 1 15-3 6 6 0 0 1 9 5 5 5 0 0 1-2 9H16a6 6 0 0 1 2-11z"/><path fill="#d9a441" d="M8 52h44v52H8z"/><path fill="#c8553d" d="M52 40h50v64H52z"/><path fill="#588b8b" d="M102 48h46v56h-46z"/><path fill="#8a5a1c" d="m4 52 26-16 26 16z"/><path fill="#7d2f20" d="M48 40h58v5H48z"/><path fill="#2f5454" d="m98 48 27-14 27 14z"/><path fill="#fdf6ea" d="M16 60h10v13H16zm18 0h10v13H34zm26-9h9v12h-9zm17 0h9v12h-9zm17 0h5v12h-5zM60 70h9v12h-9zm34 0h5v12h-5zM110 56h10v13h-10zm20 0h10v13h-10z"/><path fill="#3a2417" d="M25 84h12v20H25zm50-14h13v34H75zm43 14h14v20h-14z"/><path fill="#6b7f5a" d="M0 104h160v16H0z"/></svg>')}`

const doors = [
  { id: 'bakery', name: 'Bakery', hours: 'From 7 to 14', x: 19, y: 54, text: 'Cheese bread out of the oven at eight.' },
  { id: 'rooms', name: 'Rooms', hours: 'All day', x: 51, y: 46, text: 'Six rooms, the two at the top with a view of the harbour.' },
  { id: 'books', name: 'Books', hours: 'From 11 to 19', x: 78, y: 53, text: 'Old maps, and a cat.' },
]

// The same places in a list: a row opens its point. `open` is yours to keep, so both know of each other.
export default function Demo() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassHotspots aria-label="Doors on the street">
        <img src={street} width={1200} height={900} alt="Three houses on a street" className="h-auto w-full rounded-3xl" />
        {doors.map(({ id, name, x, y, text }, i) => (
          <GlassHotspot key={id} x={x} y={y} label={name} mark={i + 1} pulse={false} open={open === id} onOpenChange={(is) => setOpen((now) => (is ? id : now === id ? null : now))}>
            <GlassPopoverTitle>{name}</GlassPopoverTitle>
            <GlassPopoverDescription>{text}</GlassPopoverDescription>
            <GlassPopoverClose>Done</GlassPopoverClose>
          </GlassHotspot>
        ))}
      </GlassHotspots>
      <GlassItemGroup>
        {doors.map(({ id, name, hours }, i) => (
          <GlassItem key={id} asChild title={`${i + 1}. ${name}`} meta={hours}>
            <button type="button" onClick={() => setOpen(id)} />
          </GlassItem>
        ))}
      </GlassItemGroup>
    </div>
  )
}
