'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Bookmark02Icon, StarIcon, ThumbsUpIcon } from '@hugeicons/core-free-icons'

import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'

// Any outline will do: it is filled with the tone when it is pressed. `label` says what the press
// means, and `showLabel` writes it before the number.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassLikeButton icon={<HugeiconsIcon icon={ThumbsUpIcon} />} tone="blue" label="Helpful" showLabel count={48} defaultPressed countLabel={(n) => `${n} found this helpful`} />
      <GlassLikeButton icon={<HugeiconsIcon icon={StarIcon} />} tone="yellow" label="Star" showLabel count={12_438} defaultPressed countLabel={(n) => `${n} stars`} />
      <GlassLikeButton icon={<HugeiconsIcon icon={Bookmark02Icon} />} tone="neutral" label="Save" showLabel />
    </div>
  )
}
