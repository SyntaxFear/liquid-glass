import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon } from '@hugeicons/core-free-icons'

import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'

// Over a picture that goes down to the end of the page the footer is one pane of glass.
// Its words are dark or light by what lies behind them.
export default function Demo() {
  return (
    <div className="relative isolate w-full max-w-3xl px-3 pt-20 pb-3">
      <span aria-hidden className="absolute top-0 left-[6%] -z-10 size-64 rounded-full bg-[#0a84ff]" />
      <span aria-hidden className="absolute right-[8%] bottom-0 -z-10 size-56 rounded-full bg-[#ff9f0a]" />
      <GlassFooter variant="glass">
        <GlassFooterBrand href="#harbour" description="A guest house by the water.">
          <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
          Harbour House
        </GlassFooterBrand>
        <GlassFooterLinks>
          <GlassFooterGroup title="Stay" defaultOpen>
            <GlassFooterLink href="#harbour" current>
              Rooms
            </GlassFooterLink>
            <GlassFooterLink href="#harbour">Breakfast</GlassFooterLink>
          </GlassFooterGroup>
          <GlassFooterGroup title="Around here">
            <GlassFooterLink href="#harbour">The old port</GlassFooterLink>
            <GlassFooterLink href="#harbour">Ferries</GlassFooterLink>
          </GlassFooterGroup>
        </GlassFooterLinks>
        <GlassFooterEnd>
          © 2026 Harbour House
          <GlassFooterLink href="#harbour">Legal notice</GlassFooterLink>
        </GlassFooterEnd>
      </GlassFooter>
    </div>
  )
}
