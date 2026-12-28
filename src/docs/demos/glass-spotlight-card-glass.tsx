import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'

// One card by itself, over a picture: with `variant="glass"` it is a GlassCard. Its light reaches a little
// less far (`reach`), and is in the colour of the words, so it is right on light glass and on dark.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center py-10">
      <span aria-hidden className="absolute top-0 left-[14%] -z-10 size-48 rounded-full bg-[#ff9f0a]" />
      <span aria-hidden className="absolute right-[12%] bottom-0 -z-10 size-44 rounded-full bg-[#30b0c7]" />
      <GlassSpotlightCard variant="glass" reach={180} className="w-full max-w-80 p-5">
        <p className="text-sm opacity-70">For small teams</p>
        <p className="mt-6 text-[40px] leading-none font-semibold tracking-tight">$12</p>
        <p className="mt-2 text-sm opacity-70">a month for each of you</p>
        <GlassSoftButton size="lg" className="mt-6 w-full">
          Try it for a month
        </GlassSoftButton>
      </GlassSpotlightCard>
    </div>
  )
}
