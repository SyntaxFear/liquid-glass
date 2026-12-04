import { useState } from 'react'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { Glyph, PANEL, QUIET } from '@/components/liquid-glass/glass-parts'

const days = [
  { id: 'mon', name: 'Fly to Tbilisi', note: 'Lands at 16:40', by: 'Plane' },
  { id: 'tue', name: 'Old town, sulphur baths', note: 'Booked for 18:00', by: 'On foot' },
  { id: 'wed', name: 'Up to Kazbegi', note: 'Three hours', by: 'Car' },
]

// Every row has its own menu, on the same button that opens the row: `asChild` puts the trigger on it.
// Mark a day done and the menu stays, as an option in it does; the row under it keeps its wash until the
// menu has gone. On the last row there is no room below, and the glass grows upwards.
export default function Demo() {
  const [done, setDone] = useState<string[]>(['tue'])
  const [by, setBy] = useState<Record<string, string>>(Object.fromEntries(days.map((day) => [day.id, day.by])))
  return (
    <ul className={`w-full max-w-md p-1.5 ${PANEL}`}>
      {days.map(({ id, name, note }) => (
        <li key={id}>
          <GlassContextMenu>
            <GlassContextMenuTrigger asChild>
              <button type="button" className="flex h-14 w-full cursor-pointer items-center gap-3 rounded-[14px] px-3.5 text-start text-neutral-900 dark:text-white">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] leading-5 font-medium">{name}</span>
                  <span className={`block truncate text-[13px] leading-[18px] ${QUIET}`}>
                    {note}, {by[id].toLowerCase()}
                  </span>
                </span>
                {done.includes(id) && <Glyph name="check" />}
              </button>
            </GlassContextMenuTrigger>
            <GlassContextMenuContent aria-label={name}>
              <GlassMenuCheckboxItem value="done" checked={done.includes(id)} onCheckedChange={(on) => setDone((last) => (on ? [...last, id] : last.filter((one) => one !== id)))}>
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
        </li>
      ))}
    </ul>
  )
}
