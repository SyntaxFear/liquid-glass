import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

// The three ways it is used: upright between facts in a row, across between two parts, and with a
// word in its middle between two choices. The line takes the colour of the text around it, faint.
export default function Demo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-5 text-sm text-neutral-900 dark:text-white">
      <div>
        <p className="text-[17px] leading-6 font-semibold">Harbour House</p>
        <div className="mt-1.5 flex gap-3 leading-5 text-neutral-600 dark:text-neutral-400">
          3 nights
          <GlassSeparator orientation="vertical" />
          2 guests
          <GlassSeparator orientation="vertical" />
          1 room
        </div>
      </div>
      <GlassSeparator />
      <div className="flex justify-between leading-5 font-medium tabular-nums">
        Total <span>€420</span>
      </div>
      <div className="flex flex-col gap-3">
        <GlassButton material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Reserve
        </GlassButton>
        <GlassSeparator>or</GlassSeparator>
        <GlassButton>Ask the host</GlassButton>
      </div>
    </div>
  )
}
