import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, FlashIcon, FlashOffIcon, MicIcon, MicOff01Icon, Moon02Icon, PinIcon, Wifi01Icon } from '@hugeicons/core-free-icons'

import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

// Top row: the five tones, each beside the thing it says. Middle: the four sizes, an icon alone and
// with its word. Bottom: what cannot be pressed, off and on.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggle defaultPressed icon={<HugeiconsIcon icon={PinIcon} />} pressedIcon={<HugeiconsIcon icon={PinIcon} className="fill-current" />}>
          Pin
        </GlassToggle>
        <GlassToggle defaultPressed tone="green" icon={<HugeiconsIcon icon={Wifi01Icon} />}>
          Online
        </GlassToggle>
        <GlassToggle defaultPressed tone="orange" icon={<HugeiconsIcon icon={FlashOffIcon} />} pressedIcon={<HugeiconsIcon icon={FlashIcon} className="fill-current" />}>
          Flash
        </GlassToggle>
        <GlassToggle defaultPressed tone="red" icon={<HugeiconsIcon icon={MicIcon} />} pressedIcon={<HugeiconsIcon icon={MicOff01Icon} />}>
          Mute
        </GlassToggle>
        <GlassToggle defaultPressed tone="neutral" icon={<HugeiconsIcon icon={Moon02Icon} />} pressedIcon={<HugeiconsIcon icon={Moon02Icon} className="fill-current" />}>
          Quiet
        </GlassToggle>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
          <GlassToggle key={size} size={size} defaultPressed={size === 'lg'} aria-label={`Like, ${size}`} icon={<HugeiconsIcon icon={FavouriteIcon} />} pressedIcon={<HugeiconsIcon icon={FavouriteIcon} className="fill-current" />} />
        ))}
        <GlassToggle size="xl" icon={<HugeiconsIcon icon={FavouriteIcon} />} pressedIcon={<HugeiconsIcon icon={FavouriteIcon} className="fill-current" />}>
          Like
        </GlassToggle>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassToggle disabled>Record</GlassToggle>
        <GlassToggle disabled defaultPressed>
          Shared
        </GlassToggle>
      </div>
    </div>
  )
}
