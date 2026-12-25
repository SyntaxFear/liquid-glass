import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
export default function Nav() {
  const old = new URLSearchParams(location.search).get('old')
  const mine = <GlassSidebarTrigger asChild><GlassSoftButton size="lg" variant="bare" iconOnly aria-label="Toggle sidebar"><Glyph name="more" /></GlassSoftButton></GlassSidebarTrigger>
  return <GlassSidebarProvider storageKey={null} className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><GlassSidebar><GlassSidebarContent><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton href="#">Orders</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
    <div className="min-w-0 flex-1"><GlassNavbar>{old && <GlassSidebarTrigger />}<GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#" current>Home</GlassNavbarLink><GlassNavbarLink href="#">Boats</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions>{!old && mine}<GlassNavbarAction variant="solid">New</GlassNavbarAction></GlassNavbarActions></GlassNavbar></div></GlassSidebarProvider>
}
