import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const rooms = [
  { name: 'Today', beds: ['Room 4, Ines', 'Room 7, Kofi', 'Room 9, Aiko'] },
  { name: 'Bookings', beds: ['2 May, Lars', '4 May, Priya', '11 May, Tomas'] },
  { name: 'Guests', beds: ['Aiko, from Kobe', 'Kofi, from Accra', 'Ines, from Porto'] },
  { name: 'Prices', beds: ['Single, €64', 'Double, €92', 'Family, €130'] },
]

// The same parts where the links do not fit between the name and the actions: press the two lines, and
// they come in a sheet from the top of the screen. Every bar does this on a phone.
export default function Demo() {
  const [at, setAt] = useState('Today')
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-[22.5rem] overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[22rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The app">
        <GlassNavbar skipTo={null}>
          <GlassNavbarBrand href="#guest-house">Casa Lume</GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Casa Lume">
            {rooms.map(({ name }) => (
              <GlassNavbarLink key={name} href="#guest-house" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction aria-label="Ines Duarte" className="px-0">
              <GlassAvatar name="Ines Duarte" className="size-8" />
            </GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="guest-house" className="px-5 pt-6 pb-6">
          <h3 className="text-[22px] leading-7 font-semibold">{at}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {rooms.find(({ name }) => name === at)!.beds.map((bed, i) => (
              <li key={bed} className="flex h-24 items-end rounded-2xl p-4 font-medium text-white" style={{ background: ['#0f766e', '#7e22ce', '#b45309'][i] }}>
                {bed}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
