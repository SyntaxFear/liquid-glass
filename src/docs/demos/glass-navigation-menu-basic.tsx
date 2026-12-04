import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, CustomerSupportIcon, Location01Icon, NewsIcon, Route01Icon, Ticket01Icon, Train01Icon } from '@hugeicons/core-free-icons'

import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

const travel = [
  { name: 'Routes', line: 'Every line on one map', icon: Route01Icon },
  { name: 'Stations', line: 'Lockers, lifts, first trains', icon: Location01Icon },
  { name: 'Passes', line: 'One ticket for a week or a month', icon: Ticket01Icon },
]
const learn = [
  { name: 'Guides', line: 'How to sleep on a night train', icon: BookOpen01Icon },
  { name: 'News', line: 'New lines and works on old ones', icon: NewsIcon },
]
const help = [
  { name: 'Ask us', line: 'People, from six to midnight', icon: CustomerSupportIcon },
  { name: 'Late trains', line: 'What you get back, and how', icon: Train01Icon },
]

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const links = (list: typeof travel) =>
  list.map(({ name, line, icon }) => (
    <GlassNavigationMenuLink key={name} href="#trains" onClick={(event) => event.preventDefault()} icon={<HugeiconsIcon icon={icon} />} description={line}>
      {name}
    </GlassNavigationMenuLink>
  ))

// Rest the pointer on Travel, then move along the bar: one pane of glass goes with you, and is as
// large as each panel. From the word down to a link the way is safe, also across another word. With
// the keyboard ← and → go along the bar and ↓ goes into the panel; on a phone a press opens it.
export default function Demo() {
  return (
    <div id="trains" className="relative isolate flex h-[26rem] w-full max-w-xl justify-center pt-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassNavigationMenu aria-label="Trains" className="self-start">
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-[1fr_12rem]">
            <div className="grid gap-1">{links(travel)}</div>
            <GlassNavigationMenuCard
              href="#trains"
              onClick={(event) => event.preventDefault()}
              description="Six trains, one ticket"
              media={
                <span aria-hidden className="absolute inset-0 grid grid-rows-[3fr_2fr_1fr] bg-[#8ecae6]">
                  <span className="relative">
                    <span className="absolute end-5 top-4 size-7 rounded-full bg-[#ffd166]" />
                  </span>
                  <span className="bg-[#4f9d69]" />
                  <span className="bg-[#2d6a4f]" />
                </span>
              }
            >
              Spring by rail
            </GlassNavigationMenuCard>
          </GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Learn</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-72">{links(learn)}</GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Help</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-80">
            {links(help)}
            <p className="px-3 pt-2 pb-2 text-[13px] leading-[18px] opacity-70">The office in Tbilisi is closed on 26 May.</p>
          </GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuLink href="#trains" onClick={(event) => event.preventDefault()}>
            Prices
          </GlassNavigationMenuLink>
        </GlassNavigationMenuItem>
      </GlassNavigationMenu>
    </div>
  )
}
