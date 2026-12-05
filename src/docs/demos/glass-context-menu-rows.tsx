import { useState } from 'react'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'

const days = [
  { id: 'mon', name: 'Fly to Tbilisi', note: 'Lands at 16:40', by: 'Plane' },
  { id: 'tue', name: 'Old town, sulphur baths', note: 'Booked for 18:00', by: 'On foot' },
  { id: 'wed', name: 'Up to Kazbegi', note: 'Three hours', by: 'Car' },
]

// Every row has its own menu: `asChild` puts the trigger on the row, and a press marks the day done.
// Mark a day done and the menu stays, as an option in it does; the row under it keeps its wash until the
// menu has gone. On the last row there is no room below, and the glass grows upwards.
export default function Demo() {
  const [done, setDone] = useState<string[]>(['tue'])
  const [by, setBy] = useState<Record<string, string>>(Object.fromEntries(days.map((day) => [day.id, day.by])))
  const mark = (id: string, on: boolean) => setDone((last) => (on ? [...last, id] : last.filter((one) => one !== id)))
  return (
    <GlassPanel className="w-full max-w-md overflow-clip">
      <GlassItemGroup variant="bare" aria-label="Days">
        {days.map(({ id, name, note }) => (
          <GlassContextMenu key={id}>
            <GlassContextMenuTrigger asChild>
              <GlassItem title={name} description={`${note}, ${by[id].toLowerCase()}`} meta={done.includes(id) && <Glyph name="check" />} onClick={() => mark(id, !done.includes(id))} />
            </GlassContextMenuTrigger>
            <GlassContextMenuContent aria-label={name}>
              <GlassMenuCheckboxItem value="done" checked={done.includes(id)} onCheckedChange={(on) => mark(id, on)}>
                Done
              </GlassMenuCheckboxItem>
              <GlassMenuSeparator />
              <GlassMenuGroup>
                <GlassMenuLabel>Getting there</GlassMenuLabel>
                <GlassMenuRadioGroup value={by[id]} onValueChange={(way) => setBy((last) => ({ ...last, [id]: way }))}>
                  <GlassMenuRadioItem value="Plane">Plane</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="Car">Car</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="On foot">On foot</GlassMenuRadioItem>
                </GlassMenuRadioGroup>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuItem>Move to another day</GlassMenuItem>
            </GlassContextMenuContent>
          </GlassContextMenu>
        ))}
      </GlassItemGroup>
    </GlassPanel>
  )
}
