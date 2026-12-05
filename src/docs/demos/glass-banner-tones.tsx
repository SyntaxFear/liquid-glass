import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

// With a `tone` it is one flat colour, for what has to be seen at once. At most one of these stands
// on a page; the last one here is at the foot of it.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3 overflow-hidden rounded-[20px]">
      <GlassBanner tone="red" sticky={false} action={<GlassBannerAction>Status</GlassBannerAction>}>
        Tickets cannot be bought right now
      </GlassBanner>
      <GlassBanner tone="orange" sticky={false} dismissible>
        Trains to Borjomi run an hour late today
      </GlassBanner>
      <GlassBanner tone="green" sticky={false} dismissible>
        Payments work again. Thank you for waiting.
      </GlassBanner>
      <GlassBanner tone="blue" sticky={false} dismissible action={<GlassBannerAction>Choose a plan</GlassBannerAction>}>
        Your trial ends on Friday
      </GlassBanner>
      <GlassBanner tone="neutral" side="bottom" sticky={false} action={<GlassBannerAction>Reload</GlassBannerAction>}>
        A new version is ready
      </GlassBanner>
    </div>
  )
}
