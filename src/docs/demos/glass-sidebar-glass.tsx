import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Bicycle01Icon, Bus01Icon, Logout01Icon, Settings01Icon, Train01Icon, Tree06Icon, WalkingIcon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'

const layers = [
  { name: 'Trams', icon: Train01Icon },
  { name: 'Buses', icon: Bus01Icon },
  { name: 'Bicycles', icon: Bicycle01Icon },
  { name: 'On foot', icon: WalkingIcon },
  { name: 'Parks', icon: Tree06Icon },
]

// Flat blocks for a town: `span` columns by `tall` rows each.
const blocks = [
  [2, 2, '#86c98f'], [1, 1, '#f1c27a'], [2, 1, '#e7e3da'], [3, 2, '#6fb1e4'], [1, 1, '#e98b75'], [2, 1, '#e7e3da'],
  [1, 2, '#e7e3da'], [2, 2, '#e98b75'], [1, 1, '#b69be0'], [2, 1, '#e7e3da'], [3, 1, '#6fb1e4'], [2, 2, '#f1c27a'],
  [1, 1, '#86c98f'], [2, 1, '#e7e3da'], [2, 2, '#86c98f'], [1, 1, '#e98b75'], [2, 2, '#e7e3da'], [1, 1, '#6fb1e4'],
  [3, 1, '#b69be0'], [2, 1, '#e7e3da'], [1, 1, '#f1c27a'], [2, 1, '#e98b75'], [1, 1, '#e7e3da'], [2, 1, '#86c98f'],
] as const

// Over a map the sidebar floats, 12 px from the edges, and the town goes on behind it. Fold it and it
// gives the town back. Press the name at its foot: the glass of a menu grows out of that row.
export default function Demo() {
  const [at, setAt] = useState('Trams')
  return (
    <GlassSidebarProvider storageKey={null} shortcut={null} className="relative isolate h-[30rem] max-w-2xl overflow-hidden rounded-[36px] bg-[#f7f4ec] dark:bg-[#26292e]">
      <div aria-hidden className="absolute inset-0 -z-10 grid auto-rows-[4.5rem] grid-flow-dense grid-cols-8 gap-2.5 overflow-hidden dark:opacity-45">
        {blocks.map(([span, tall, colour], i) => (
          <span key={i} className="rounded-md" style={{ gridColumn: `span ${span}`, gridRow: `span ${tall}`, background: colour }} />
        ))}
      </div>
      <GlassSidebar variant="glass" className="w-59">
        <GlassSidebarContent aria-label="The map" className="pt-3">
          <GlassSidebarGroup>
            <GlassSidebarGroupLabel>On the map</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent>
              <GlassSidebarMenu>
                {layers.map(({ name, icon }) => (
                  <GlassSidebarMenuItem key={name}>
                    <GlassSidebarMenuButton current={name === at} onClick={() => setAt(name)}>
                      <HugeiconsIcon icon={icon} />
                      {name}
                    </GlassSidebarMenuButton>
                  </GlassSidebarMenuItem>
                ))}
              </GlassSidebarMenu>
            </GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassMenu>
            <GlassMenuTrigger asChild>
              <GlassSidebarMenuButton size="lg" tooltip="Aiko Tanaka">
                <GlassAvatar name="Aiko Tanaka" className="size-8" />
                <span>Aiko Tanaka</span>
              </GlassSidebarMenuButton>
            </GlassMenuTrigger>
            <GlassMenuContent side="top">
              <GlassMenuItem>
                <HugeiconsIcon icon={Settings01Icon} />
                Settings
              </GlassMenuItem>
              <GlassMenuItem>
                <HugeiconsIcon icon={Logout01Icon} />
                Sign out
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>
        </GlassSidebarFooter>
        <GlassSidebarRail />
      </GlassSidebar>
      <div className="min-w-0 flex-1 p-3">
        <GlassSidebarTrigger className="bg-white text-neutral-900 hover:bg-neutral-100" />
      </div>
    </GlassSidebarProvider>
  )
}
