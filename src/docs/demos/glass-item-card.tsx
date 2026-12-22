import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, CreditCardIcon, LanguageCircleIcon, MapsIcon, Notification02Icon } from '@hugeicons/core-free-icons'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'

const More = () => <HugeiconsIcon icon={ArrowRight01Icon} className="opacity-60 rtl:-scale-x-100" />

// Settings on a card of glass over a picture: `variant="bare"` puts nothing under the rows, and they
// take the card's corners. Three rows are links. The last is only read: its button has a press of its
// own, and lights the glass where it is pressed, as the rows do.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center overflow-clip rounded-[28px] bg-[#cfe6f5] px-4 dark:bg-[#12324a]">
      <span aria-hidden className="absolute -bottom-24 -left-10 -z-10 size-72 rounded-full bg-[#3f8f7a] dark:bg-[#184b3f]" />
      <span aria-hidden className="absolute -right-16 -bottom-28 -z-10 size-96 rounded-full bg-[#2f7468] dark:bg-[#174438]" />
      <span aria-hidden className="absolute top-10 right-20 -z-10 size-16 rounded-full bg-[#ffb03a]" />
      <GlassCard className="w-full max-w-sm">
        <GlassItemGroup variant="bare" aria-label="Settings">
          <GlassItem href="#language" media={<HugeiconsIcon icon={LanguageCircleIcon} />} title="Language" meta={<>Português<More /></>} />
          <GlassItem href="#news" media={<HugeiconsIcon icon={Notification02Icon} />} title="News" description="Ferries, weather, gate changes" meta={<More />} />
          <GlassItem href="#card" media={<HugeiconsIcon icon={CreditCardIcon} />} title="Paid with" meta={<>Visa 4821<More /></>} />
          <GlassItem media={<HugeiconsIcon icon={MapsIcon} />} title="Offline map" description="All nine islands" actions={<GlassItemAction>Download</GlassItemAction>} />
        </GlassItemGroup>
      </GlassCard>
    </div>
  )
}
