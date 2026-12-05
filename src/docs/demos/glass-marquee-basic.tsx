import { HugeiconsIcon } from '@hugeicons/react'
import { AnchorIcon, BridgeIcon, Compass01Icon, FlowerIcon, KiteIcon, Moon02Icon, Train01Icon } from '@hugeicons/core-free-icons'

import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'

const partners = [
  { name: 'Harbourline', icon: AnchorIcon },
  { name: 'Kite & Co', icon: KiteIcon },
  { name: 'Old Bridge', icon: BridgeIcon },
  { name: 'Northlight', icon: Moon02Icon },
  { name: 'Meadow', icon: FlowerIcon },
  { name: 'Compass Rose', icon: Compass01Icon },
  { name: 'Night Rail', icon: Train01Icon },
]

// Rest the pointer on the row: it slows down and stands, and gathers speed again as you leave. The button at
// its end stops it for good. The names are given once; the row repeats them as often as its width needs.
export default function Demo() {
  return (
    <GlassMarquee aria-label="Our partners" className="max-w-2xl text-neutral-700 dark:text-neutral-300">
      {partners.map(({ name, icon }) => (
        <span key={name} className="flex items-center gap-2.5 text-xl font-semibold tracking-tight whitespace-nowrap">
          <HugeiconsIcon icon={icon} className="size-6" strokeWidth={2} />
          {name}
        </span>
      ))}
    </GlassMarquee>
  )
}
