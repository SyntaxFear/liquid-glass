import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, CameraIcon, Compass01Icon, GiftIcon, Tree06Icon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const panels = [
  {
    word: 'Visit',
    links: [
      { name: 'The garden', line: 'Open till dusk', icon: Tree06Icon },
      { name: 'Walks', line: 'Sundays, with Mateo', icon: Compass01Icon },
      { name: 'Groups', line: 'Up to forty people', icon: UserGroupIcon },
      { name: 'Photographs', line: 'Tripods before ten', icon: CameraIcon },
    ],
  },
  {
    word: 'Shop',
    links: [
      { name: 'Seeds', line: 'Picked and dried here', icon: GiftIcon },
      { name: 'Books', line: 'Ferns, mosses, one on rain', icon: BookOpen01Icon },
    ],
  },
]
const beds = [['Ferns', '#166534'], ['Magnolias', '#be185d'], ['Irises', '#4338ca'], ['Marigolds', '#c2410c'], ['Blue poppies', '#0369a1'], ['Camellias', '#9f1239']]

// In a GlassNavbar the menu stands where the links do: the bar is the glass, and a panel grows out of
// it. The page still goes by under both. On a phone the panels are lists in the bar's sheet.
export default function Demo() {
  const [at, setAt] = useState('Map')
  const go = (name: string) => ({ href: '#garden', current: name === at, onClick: (event: React.MouseEvent) => (event.preventDefault(), setAt(name)) })
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[28rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassNavbar skipTo="#garden">
          <GlassNavbarBrand href="#garden">Fern Hill</GlassNavbarBrand>
          <GlassNavigationMenu aria-label="Fern Hill">
            {panels.map(({ word, links }) => (
              <GlassNavigationMenuItem key={word}>
                <GlassNavigationMenuTrigger>{word}</GlassNavigationMenuTrigger>
                <GlassNavigationMenuContent className={links.length > 2 ? 'w-80 sm:w-[27rem] sm:grid-cols-2' : 'w-72'}>
                  {links.map(({ name, line, icon }) => (
                    <GlassNavigationMenuLink key={name} {...go(name)} icon={<HugeiconsIcon icon={icon} />} description={line}>
                      {name}
                    </GlassNavigationMenuLink>
                  ))}
                </GlassNavigationMenuContent>
              </GlassNavigationMenuItem>
            ))}
            {['Map', 'Join'].map((name) => (
              <GlassNavigationMenuItem key={name}>
                <GlassNavigationMenuLink {...go(name)}>{name}</GlassNavigationMenuLink>
              </GlassNavigationMenuItem>
            ))}
          </GlassNavigationMenu>
          <GlassNavbarActions>
            <GlassNavbarAction variant="solid">Tickets</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="garden" className="px-5 pt-7 pb-8">
          <h3 className="text-[28px] leading-9 font-semibold">{at}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {beds.map(([name, colour]) => (
              <li key={name} className="flex h-56 items-end rounded-2xl p-4 text-[17px] font-semibold text-white" style={{ background: colour }}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
