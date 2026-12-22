import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon } from '@hugeicons/core-free-icons'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const sections = [
  { name: 'Trips', line: 'Four ways to spend a week in May.', cards: [['Svaneti', '6 days on foot', '#0f766e'], ['Lofoten', '8 days by boat', '#0a5fd6'], ['Oaxaca', '5 days, all food', '#b45309'], ['Shikoku', '9 days by bicycle', '#be123c'], ['Puglia', '7 days by the sea', '#7e22ce'], ['Azores', '10 days, two islands', '#15803d']] },
  { name: 'Places', line: 'Where our guides live.', cards: [['Tbilisi', '14 guides', '#be123c'], ['Bergen', '6 guides', '#0f766e'], ['Kyoto', '9 guides', '#7e22ce'], ['Lisbon', '11 guides', '#b45309'], ['Cusco', '5 guides', '#15803d'], ['Hobart', '3 guides', '#0a5fd6']] },
  { name: 'Journal', line: 'Written on the way.', cards: [['Rain in Mestia', 'Nino, 4 min', '#15803d'], ['The last ferry', 'Ingrid, 6 min', '#7e22ce'], ['Nine kinds of mole', 'Mateo, 5 min', '#0a5fd6'], ['Tyres and tea', 'Haruka, 3 min', '#be123c'], ['Bread at five', 'Chiara, 4 min', '#0f766e'], ['Whales, maybe', 'Tiago, 7 min', '#b45309']] },
]

// A page in a window: scroll it, and it goes by under the bar, which gives back 8 px and frosts more.
// Press another section and the highlight travels there; hold it, and drag it along the links.
// On a phone the links are behind the two lines at its end, in a sheet from the top.
export default function Demo() {
  const [at, setAt] = useState('Trips')
  const { line, cards } = sections.find(({ name }) => name === at)!
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[26rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassNavbar skipTo="#wayfare">
          <GlassNavbarBrand href="#wayfare">
            <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
            Wayfare
          </GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Wayfare">
            {sections.map(({ name }) => (
              <GlassNavbarLink key={name} href="#wayfare" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction variant="solid">Book</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="wayfare" className="scroll-mt-20 px-5 pt-7 pb-8">
          <h3 className="text-[28px] leading-9 font-semibold">{at}</h3>
          <p className="mt-1 text-[15px] text-neutral-600 dark:text-neutral-400">{line}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {cards.map(([name, more, colour]) => (
              <li key={name} className="flex h-36 flex-col justify-end rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-[17px] leading-6 font-semibold">{name}</span>
                <span className="text-sm">{more}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
