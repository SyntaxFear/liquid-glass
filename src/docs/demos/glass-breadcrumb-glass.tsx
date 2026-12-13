import { HugeiconsIcon } from '@hugeicons/react'
import { Folder01Icon } from '@hugeicons/core-free-icons'

import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The whole trail in one clear body, for a page whose content runs on behind it. With levels folded
// the menu grows out of the three dots, and the trail stays. Behind it, only the Press demo's fine grid on
// the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-col items-center justify-center gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassBreadcrumb variant="glass" aria-label="Folder" className="justify-center">
        <GlassBreadcrumbItem href="#files" icon={<HugeiconsIcon icon={Folder01Icon} />}>
          Files
        </GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#contracts">Contracts</GlassBreadcrumbItem>
        <GlassBreadcrumbItem>2027</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <GlassBreadcrumb variant="glass" aria-label="Folder, folded" maxItems={2} className="justify-center">
        <GlassBreadcrumbItem href="#files" icon={<HugeiconsIcon icon={Folder01Icon} />}>
          Files
        </GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#contracts">Contracts</GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#2027">2027</GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#leases">Leases</GlassBreadcrumbItem>
        <GlassBreadcrumbItem>Office in Batumi</GlassBreadcrumbItem>
      </GlassBreadcrumb>
    </div>
  )
}
