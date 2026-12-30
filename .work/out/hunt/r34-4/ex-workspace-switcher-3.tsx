'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, InboxIcon, Settings01Icon, UnfoldMoreIcon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSidebar, GlassSidebarContent, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const WORKSPACES = [
  { value: 'harbour', name: 'Harbour', detail: 'Business, 24 members' },
  { value: 'studio', name: 'North Studio', detail: 'Free, 6 members' },
]
const PAGES = [
  { name: 'Inbox', icon: InboxIcon },
  { name: 'Calendar', icon: Calendar03Icon },
  { name: 'People', icon: UserGroupIcon },
]

// The first row of a sidebar is the switch: `trigger` puts the list on a row of yours. Fold the
// sidebar and the logo stays, and still opens it.
export default function Demo() {
  const [workspace, setWorkspace] = useState('harbour')
  const { name, detail } = WORKSPACES.find((one) => one.value === workspace)!
  return (
    // kit-ok: a page
    <GlassSidebarProvider className="h-[24rem] max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassSidebar className="w-60">
        <GlassSidebarHeader>
          <GlassWorkspaceSwitcher
            workspaces={WORKSPACES}
            value={workspace}
            onValueChange={setWorkspace}
            trigger={
              <GlassSidebarMenuButton size="lg" aria-label={`Workspace: ${name}`}>
                <GlassAvatar aria-hidden name={name} shape="rounded" className="size-8" />
                <span className="min-w-0 flex-1 leading-[18px]">
                  <span className="block truncate font-semibold">{name}</span>
                  <span className="block truncate text-xs font-normal opacity-70">{detail}</span>
                </span>
                <HugeiconsIcon icon={UnfoldMoreIcon} size={18} className="opacity-60" />
              </GlassSidebarMenuButton>
            }
          >
            <GlassMenuItem>
              <HugeiconsIcon icon={Settings01Icon} />
              Manage workspaces
            </GlassMenuItem>
          </GlassWorkspaceSwitcher>
        </GlassSidebarHeader>
        <GlassSidebarContent aria-label={name}>
          <GlassSidebarMenu>
            {PAGES.map((page, i) => (
              <GlassSidebarMenuItem key={page.name}>
                <GlassSidebarMenuButton current={i === 0}>
                  <HugeiconsIcon icon={page.icon} />
                  {page.name}
                </GlassSidebarMenuButton>
              </GlassSidebarMenuItem>
            ))}
          </GlassSidebarMenu>
        </GlassSidebarContent>
      </GlassSidebar>
      <div className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger />
        <h3 className="truncate px-3 pt-4 text-[22px] leading-7 font-semibold">{name}</h3>
      </div>
    </GlassSidebarProvider>
  )
}
