import { HugeiconsIcon } from '@hugeicons/react'
import { Luggage01Icon } from '@hugeicons/core-free-icons'

import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const levels = ['Trips', 'Georgia', 'Kazbegi', 'Hikes']

// The way down to this page, a link for each level and the page itself last. On a phone there is no
// room for all of it: the levels in the middle fold into three dots, whose glass grows into a menu
// with the same links.
export default function Demo() {
  return (
    <div className="flex h-[18rem] w-full max-w-lg flex-col justify-center">
      <GlassBreadcrumb>
        {levels.map((name, i) => (
          <GlassBreadcrumbItem key={name} href={`#${name.toLowerCase()}`} icon={i === 0 && <HugeiconsIcon icon={Luggage01Icon} />}>
            {name}
          </GlassBreadcrumbItem>
        ))}
        <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">Gergeti Church</h3>
      <p className="mt-1.5 text-sm leading-6 text-pretty text-neutral-600 dark:text-neutral-400">6 km there and back, 420 m up. Tamar and Kwame leave from the square at 8:30, before the clouds come in.</p>
    </div>
  )
}
