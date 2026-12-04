import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, Tag01Icon } from '@hugeicons/core-free-icons'

import { GlassChip } from '@/components/liquid-glass/glass-chip'

const orders = [
  { id: '#2041', chip: <GlassChip tone="green" dot>Paid</GlassChip> },
  { id: '#2042', chip: <GlassChip tone="orange" icon={<HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />}>Waiting</GlassChip> },
  { id: '#2043', chip: <GlassChip tone="red" dot>Refused</GlassChip> },
  { id: '#2044', chip: <GlassChip tone="blue" dot>Sent</GlassChip> },
  { id: '#2045', chip: <GlassChip icon={<HugeiconsIcon icon={Tag01Icon} strokeWidth={2} />}>Draft</GlassChip> },
]

// Chips that only mark: a tone, with a dot or an icon so the colour is not all that tells them
// apart. Under them, the three sizes.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <ul className="flex flex-col gap-2.5">
        {orders.map(({ id, chip }) => (
          <li key={id} className="flex items-center justify-between text-sm text-neutral-900 tabular-nums dark:text-white">
            Order {id}
            {chip}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-center gap-2">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <GlassChip key={size} size={size} tone="blue">
            {{ sm: '24 px', md: '28 px', lg: '32 px' }[size]}
          </GlassChip>
        ))}
      </div>
    </div>
  )
}
