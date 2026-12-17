// @ts-nocheck
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPopover, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider } from '@/components/liquid-glass/glass-sidebar'
const n = 3
export const Count = () => <div className="flex flex-col gap-4 p-6"><div className="flex items-center gap-4"><GlassButton>Filters ({n})</GlassButton><GlassPopover><GlassPopoverTrigger>Filters ({n})</GlassPopoverTrigger></GlassPopover><GlassPopover><GlassPopoverTrigger>{n} guests</GlassPopoverTrigger></GlassPopover><GlassPopconfirm title="Sure?" onConfirm={() => {}}>Delete {n} files</GlassPopconfirm></div><GlassSidebarProvider><GlassSidebar><GlassSidebarContent><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton>Orders ({n})</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarContent></GlassSidebar></GlassSidebarProvider></div>
