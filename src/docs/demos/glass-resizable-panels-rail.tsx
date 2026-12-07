import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, InboxIcon, Invoice01Icon, SidebarLeftIcon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels, createResizableController } from '@/components/liquid-glass/glass-resizable-panels'

const pages = [
  { name: 'Inbox', icon: InboxIcon },
  { name: 'Calendar', icon: Calendar03Icon },
  { name: 'Guests', icon: UserGroupIcon },
  { name: 'Invoices', icon: Invoice01Icon },
]

// Shut, this panel keeps 56 px (`collapsedSize`), and what is in it follows `data-collapsed`: the names
// go and the icons stay. The button does it from elsewhere, through a controller. The line itself has no
// capsule here (`grabber={false}`), and is taken hold of just the same.
export default function Demo() {
  const [panels] = useState(createResizableController)
  return (
    <GlassPanel className="h-72 w-full max-w-xl text-sm leading-5">
      <GlassResizablePanels controller={panels}>
        <GlassResizablePanel id="harbour-pages" defaultSize="184px" minSize="144px" maxSize={50} collapsible collapsedSize="56px" className="p-1.5">
          <nav aria-label="Pages">
            {pages.map(({ name, icon }, i) => (
              <a key={name} data-glass-item="" href="#harbour" aria-current={i === 0 ? 'page' : undefined} onClick={(event) => event.preventDefault()} className="flex h-10 items-center gap-3 rounded-[14px] ps-[13px] font-medium transition-[background-color] duration-150 outline-none hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] aria-[current]:bg-current/10">
                <HugeiconsIcon icon={icon} size={18} className="shrink-0" />
                <span className="truncate transition-opacity duration-150 in-data-collapsed:opacity-0">{name}</span>
              </a>
            ))}
          </nav>
        </GlassResizablePanel>
        <GlassResizableHandle label="Resize the pages" grabber={false} />
        <GlassResizablePanel className="flex flex-col items-start gap-4 p-4">
          <GlassButton size="sm" className="w-8 px-0!" aria-label="Fold the pages" onClick={() => panels.collapse('harbour-pages') || panels.expand('harbour-pages')}>
            <HugeiconsIcon icon={SidebarLeftIcon} />
          </GlassButton>
          <div>
            <h3 className="text-[17px] leading-6 font-semibold">Inbox</h3>
            <p className="mt-1 opacity-70">Four letters since this morning.</p>
          </div>
        </GlassResizablePanel>
      </GlassResizablePanels>
    </GlassPanel>
  )
}
