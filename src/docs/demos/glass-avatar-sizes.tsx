import { HugeiconsIcon } from '@hugeicons/react'
import { PaintBrush01Icon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const

// Every size, for a person and for a team, each with its dot. Then what stands in for a picture:
// initials, an icon of your own, a figure for nobody in particular, and a check in the badge's place.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-8">
      {(['circle', 'rounded'] as const).map((shape) => (
        <div key={shape} className="flex items-end gap-3 sm:gap-5">
          {sizes.map((size) => (
            <GlassAvatar key={size} size={size} shape={shape} name={shape === 'circle' ? 'Amara Okafor' : 'North Coast'} status="online" />
          ))}
        </div>
      ))}
      <div className="flex items-center gap-5">
        <GlassAvatar size="xl" name="Zofia Nowak" />
        <GlassAvatar size="xl" shape="rounded" name="Design">
          <HugeiconsIcon icon={PaintBrush01Icon} />
        </GlassAvatar>
        <GlassAvatar size="xl" aria-label="A guest" role="img" />
        <GlassAvatar
          size="xl"
          name="Omar Haddad"
          badgeLabel="Verified"
          badge={
            <span className="grid place-items-center bg-[#1e6ef4] text-white">
              <Glyph name="check" />
            </span>
          }
        />
      </div>
    </div>
  )
}
