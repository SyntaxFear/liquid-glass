import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon } from '@hugeicons/core-free-icons'

import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'

// At the end of a bar. The bar is glass, so the picture has none of its own (`variant="plain"`), and the
// menu grows out of where it is. The window is a page, and white as one.
export default function Demo() {
  return (
    // kit-ok: a page
    <div className="relative h-[24rem] w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      <GlassNavbar>
        <GlassNavbarBrand href="#top">
          <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
          Wayfare
        </GlassNavbarBrand>
        <GlassNavbarActions>
          <GlassUserMenu variant="plain" user={{ name: 'Yuki Tanaka', email: 'yuki@example.com' }}>
            <GlassMenuItem>Your trips</GlassMenuItem>
            <GlassMenuItem>Settings</GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem>Sign out</GlassMenuItem>
          </GlassUserMenu>
        </GlassNavbarActions>
      </GlassNavbar>
      <div className="grid grid-cols-3 gap-3 p-5">
        {['#0f766e', '#0a5fd6', '#b45309', '#be123c', '#7e22ce', '#15803d'].map((colour) => (
          <span key={colour} className="h-32 rounded-2xl" style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}
