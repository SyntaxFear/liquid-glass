'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, Door01Icon, Home01Icon, KitchenUtensilsIcon, Moon02Icon, Sun03Icon, VolumeHighIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

const rooms = [
  { id: 'kitchen', label: 'Kitchen', icon: KitchenUtensilsIcon, light: 80 },
  { id: 'hall', label: 'Hall', icon: Door01Icon, light: 0 },
  { id: 'study', label: 'Study', icon: BookOpen01Icon, light: 35 },
]

// Press the button: the controls come out of it with no pane of their own (`bare`), on the popover's glass.
// Each lamp's slider and its switch are one value. The wall behind is flat colour, for the glass to bend.
export default function Demo() {
  const [light, setLight] = useState<Record<string, number>>(Object.fromEntries(rooms.map((room) => [room.id, room.light])))
  const lit = rooms.filter((room) => light[room.id] > 0).length
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-md items-center justify-center overflow-clip rounded-[28px] bg-[#f0dcc4] dark:bg-[#33271b]">
      <div aria-hidden className="absolute -bottom-16 -left-16 -z-10 size-72 rounded-full bg-[#e08a4f]" />
      <div aria-hidden className="absolute top-24 -right-12 -z-10 size-52 rounded-full bg-[#3f7f8c]" />
      <GlassPopover>
        <GlassPopoverTrigger>
          <HugeiconsIcon icon={Home01Icon} />
          {lit ? `${lit} ${lit === 1 ? 'light' : 'lights'} on` : 'All dark'}
        </GlassPopoverTrigger>
        <GlassPopoverContent className="w-80">
          <GlassPopoverTitle>Home</GlassPopoverTitle>
          <GlassControlCenter variant="bare" aria-label="Home">
            {rooms.map(({ id, label, icon }) => (
              <GlassControlSlider key={id} label={label} tone="orange" icon={<HugeiconsIcon icon={icon} />} value={light[id]} onValueChange={(next) => setLight((was) => ({ ...was, [id]: next }))} />
            ))}
            <GlassControlToggle label="Night" icon={<HugeiconsIcon icon={Moon02Icon} />} />
            <GlassControlToggle label="Blinds" icon={<HugeiconsIcon icon={Sun03Icon} />} defaultPressed />
            {rooms.slice(0, 2).map(({ id, label, icon }) => (
              <GlassControlToggle key={id} columns={2} tone="orange" label={label} description={light[id] ? `${light[id]}%` : 'Off'} icon={<HugeiconsIcon icon={icon} />} pressed={light[id] > 0} onPressedChange={(on) => setLight((was) => ({ ...was, [id]: on ? 80 : 0 }))} />
            ))}
            <GlassControlSlider orientation="horizontal" label="Music" icon={<HugeiconsIcon icon={VolumeHighIcon} />} defaultValue={30} />
          </GlassControlCenter>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  )
}
