import { HugeiconsIcon } from '@hugeicons/react'
import { MusicNote01Icon } from '@hugeicons/core-free-icons'

import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'

// Move the mouse over the card, or put a finger on it: it leans to where you are. The icon and the title are
// layers that float above it, the higher one by more. The coloured shapes give the glass something behind it.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center py-10">
      <span aria-hidden className="absolute top-2 right-[14%] -z-10 size-44 rounded-full bg-[#ff375f]" />
      <span aria-hidden className="absolute bottom-0 left-[12%] -z-10 size-52 rounded-full bg-[#0a84ff]" />
      <GlassTiltCard className="flex h-56 w-full max-w-80 flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm opacity-70">Tonight, 20:30</p>
          <GlassTiltLayer depth={60} className="grid size-12 shrink-0 place-items-center rounded-[14px] bg-current/10">
            <HugeiconsIcon icon={MusicNote01Icon} className="size-6" />
          </GlassTiltLayer>
        </div>
        <GlassTiltLayer depth={30}>
          <p className="text-[28px] leading-8 font-semibold tracking-tight">Night at the opera</p>
          <p className="mt-1 text-sm opacity-70">Row 4, seat 12</p>
        </GlassTiltLayer>
      </GlassTiltCard>
    </div>
  )
}
