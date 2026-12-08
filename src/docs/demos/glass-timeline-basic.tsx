import { HugeiconsIcon } from '@hugeicons/react'
import { DeliveryTruck01Icon, Home03Icon, PackageIcon, ShoppingBasket01Icon } from '@hugeicons/core-free-icons'

import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const HOUR = 36e5
const now = Date.now()

const steps = [
  { id: 'ordered', title: 'Ordered', time: now - 52 * HOUR, icon: <HugeiconsIcon icon={ShoppingBasket01Icon} /> },
  { id: 'packed', title: 'Packed', time: now - 26 * HOUR, icon: <HugeiconsIcon icon={PackageIcon} />, body: 'Two boxes, 4 kg' },
  { id: 'way', title: 'On the way', time: now - 2 * HOUR, icon: <HugeiconsIcon icon={DeliveryTruck01Icon} />, body: 'With Tomasz, three stops before you', active: true },
  { id: 'door', title: 'At your door', timeLabel: 'Today, around five', icon: <HugeiconsIcon icon={Home03Icon} /> },
]

// The line is drawn as far as the step it stands at, once, when that comes into view. The times are said
// as people say them, and keep up; rest the pointer on one for the whole date. Tab reaches the list, and
// the arrow keys go from one event to the next.
export default function Demo() {
  return <GlassTimeline aria-label="Order 4118" items={steps} className="max-w-sm text-neutral-900 dark:text-white" />
}
