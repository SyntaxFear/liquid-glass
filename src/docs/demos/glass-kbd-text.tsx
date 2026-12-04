import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

// In a line of text, at 20 px, where it does not push the lines apart. A key that has no name in
// `keys` is written by hand, as `fn` is here.
export default function Demo() {
  return (
    <p className="max-w-sm text-[15px] leading-7 text-pretty text-neutral-900 dark:text-white">
      Press <GlassKbd size="sm" keys="mod+shift+k" /> to open the command list from anywhere, then <GlassKbd size="sm" keys="up" /> and <GlassKbd size="sm" keys="down" /> to choose, and <GlassKbd size="sm" keys="esc" /> to leave it. To dictate, hold <GlassKbd size="sm">fn</GlassKbd>.
    </p>
  )
}
