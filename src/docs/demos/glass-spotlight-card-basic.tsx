import { HugeiconsIcon } from '@hugeicons/react'
import { CloudUploadIcon, Database01Icon, Globe02Icon, LockIcon } from '@hugeicons/core-free-icons'

import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'

const parts = [
  { icon: Globe02Icon, title: 'Everywhere', text: 'Your site stands in 34 cities, near whoever opens it.' },
  { icon: LockIcon, title: 'Locked', text: 'Certificates are made and renewed without you.' },
  { icon: Database01Icon, title: 'Kept', text: 'A copy every hour, and thirty days to go back.' },
  { icon: CloudUploadIcon, title: 'Published', text: 'Push a change and it is online in a minute.' },
]

// Move the mouse over the cards. The group has one light for all of them, so near an edge it shows on the next
// card too, and on the lines of those around it.
export default function Demo() {
  return (
    <GlassSpotlightGroup className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
      {parts.map(({ icon, title, text }) => (
        <GlassSpotlightCard key={title} className="p-5">
          <HugeiconsIcon icon={icon} className="size-6" />
          <h3 className="mt-8 text-[17px] leading-6 font-semibold">{title}</h3>
          <p className="mt-1 text-sm opacity-70">{text}</p>
        </GlassSpotlightCard>
      ))}
    </GlassSpotlightGroup>
  )
}
