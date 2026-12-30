'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { CreditCardIcon, HelpCircleIcon, Logout01Icon, Settings01Icon } from '@hugeicons/core-free-icons'

import { GlassMenuItem, GlassMenuSeparator, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="#f2c14e" d="M0 0h80v80H0z"/><path fill="#3b2417" d="M22 36c0-16 8-23 18-23s18 7 18 23v24H22z"/><path fill="#f1c9a5" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="#f1c9a5"/><path fill="#3b2417" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="#2f6f8f" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>',
)}`

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the picture: the rim of glass around it swells into the menu, with who is signed in at its head.
// In the corner of an app it would lie along the button's end (`align`, its default). Behind it is Menu's
// grid: plain DOM, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-start justify-center pt-12">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassUserMenu size="lg" align="center" user={{ name: 'Ana Beridze', email: 'ana@example.com', src: portrait, status: 'online' }}>
        <GlassMenuItem shortcut="Mod+,">
          <HugeiconsIcon icon={Settings01Icon} strokeWidth={2} />
          Settings
          <GlassMenuShortcut />
        </GlassMenuItem>
        <GlassMenuItem>
          <HugeiconsIcon icon={CreditCardIcon} strokeWidth={2} />
          Billing
        </GlassMenuItem>
        <GlassMenuItem>
          <HugeiconsIcon icon={HelpCircleIcon} strokeWidth={2} />
          Help
        </GlassMenuItem>
        <GlassMenuSeparator />
        <GlassMenuItem>
          <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
          Sign out
        </GlassMenuItem>
      </GlassUserMenu>
    </div>
  )
}
