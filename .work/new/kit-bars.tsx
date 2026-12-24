import type { ReactNode } from 'react'

import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import {
  GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider,
} from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

/** A page with room kept free at both ends for what is jumped to, as the docs tell people to write. */
function Tall({ bar, foot, box }: { bar?: ReactNode; foot?: ReactNode; box?: boolean }) {
  const page = (
    <>
      {bar}
      <main id="main">
        {Array.from({ length: 12 }, (_, i) => (
          <section key={i} className="h-72 border-b border-black/10 p-5">
            <h2 id={`part-${i}`}>Part {i}</h2>
            <a href="#main">A link in {i}</a>
          </section>
        ))}
      </main>
      {foot}
    </>
  )
  return box ? <div className="h-96 overflow-y-auto scroll-pt-20 scroll-pb-24" id="box">{page}</div> : (
    <>
      <style>{'html { scroll-padding: 5rem 0 6rem }'}</style>
      {page}
    </>
  )
}
const Bar = ({ className }: { className?: string }) => (
  <GlassNavbar className={className} data-bar="">
    <GlassNavbarBrand href="#main">Wayfare</GlassNavbarBrand>
    <GlassNavbarActions>
      <GlassNavbarAction>Sign in</GlassNavbarAction>
      <GlassNavbarAction variant="solid">Book</GlassNavbarAction>
    </GlassNavbarActions>
  </GlassNavbar>
)
export const Navbar = () => <Tall bar={<Bar />} />
export const NavbarFixed = () => <Tall bar={<Bar className="fixed" />} />
export const NavbarInBox = () => <Tall box bar={<Bar />} />
/** It goes with the page, and is no bar that stays. */
export const NavbarStatic = () => <Tall bar={<Bar className="relative" />} />
const Head = ({ className }: { className?: string }) => (
  <GlassPageHeader
    data-bar=""
    className={className}
    title="Svaneti"
    description="Six days on foot."
    back={<GlassPageHeaderBack href="#main">Trips</GlassPageHeaderBack>}
    actions={
      <>
        <GlassSoftButton size="lg">Share</GlassSoftButton>
        <GlassSoftButton size="lg">Save</GlassSoftButton>
      </>
    }
  />
)
export const PageHeader = () => <Tall bar={<Head />} />
export const PageHeaderUnder = () => <Tall bar={<Head className="top-20" />} />
export const Pill = () => <Tall bar={<GlassTableOfContents data-bar="" from="#main" variant="pill" hash={false} />} />
export const Beside = () => (
  <Tall
    bar={
      <div className="absolute inset-y-0 end-0 h-[3400px] w-52">
        <GlassTableOfContents data-bar="" from="#main" hash={false} />
      </div>
    }
  />
)
export const BesideLow = () => (
  <Tall
    bar={
      <div className="absolute inset-y-0 end-0 h-[3400px] w-52">
        <GlassTableOfContents data-bar="" from="#main" hash={false} className="max-h-48" />
      </div>
    }
  />
)
export const Banner = () => <Tall bar={<GlassBanner data-bar="" dismissible action={<GlassBannerAction>Timetable</GlassBannerAction>}>Night trains are back</GlassBanner>} />
export const BannerFoot = () => <Tall foot={<GlassBanner data-bar="" side="bottom" dismissible action={<GlassBannerAction>Timetable</GlassBannerAction>}>Night trains are back</GlassBanner>} />
export const ActionBar = () => (
  <Tall
    foot={
      <GlassActionBar data-bar="" count={2} onClear={() => {}}>
        <GlassToolbarButton label="Archive" onSelect={() => {}} />
        <GlassToolbarButton label="Delete" onSelect={() => {}} />
      </GlassActionBar>
    }
  />
)
export const TabBar = () => (
  <Tall
    foot={
      <div data-bar="" className="sticky bottom-3 flex justify-center">
        <GlassTabBar
          aria-label="Library"
          items={[
            { value: 'a', label: 'Home', icon: <i /> },
            { value: 'b', label: 'New', icon: <i /> },
          ]}
        />
      </div>
    }
  />
)
export const Floating = () => <Tall foot={<div data-bar=""><GlassFloatingActionButton label="Add" icon={<i />} /></div>} />
/** More links than fit: they scroll in it. */
const Side = ({ variant }: { variant?: 'glass' }) => (
  <GlassSidebarProvider>
    <GlassSidebar data-bar="" variant={variant}>
      <GlassSidebarHeader>
        <GlassSidebarMenuButton href="#main">Harbour</GlassSidebarMenuButton>
      </GlassSidebarHeader>
      <GlassSidebarContent>
        <GlassSidebarMenu>
          {Array.from({ length: 20 }, (_, i) => (
            <GlassSidebarMenuItem key={i}>
              <GlassSidebarMenuButton href="#main">Link {i}</GlassSidebarMenuButton>
            </GlassSidebarMenuItem>
          ))}
        </GlassSidebarMenu>
      </GlassSidebarContent>
      <GlassSidebarFooter>
        <GlassSidebarMenuButton href="#main">Ines</GlassSidebarMenuButton>
      </GlassSidebarFooter>
    </GlassSidebar>
    <GlassSidebarInset>
      <Tall />
    </GlassSidebarInset>
  </GlassSidebarProvider>
)
export const Sidebar = () => <Side />
export const SidebarGlass = () => <Side variant="glass" />
/** A long menu that opens out of the bar. */
export const MenuOut = () => (
  <Tall
    bar={
      <GlassPageHeader
        data-bar=""
        title="Svaneti"
        actions={
          <GlassMenu>
            <GlassMenuTrigger asChild>
              <GlassSoftButton size="lg">More</GlassSoftButton>
            </GlassMenuTrigger>
            <GlassMenuContent className="max-h-60">
              {Array.from({ length: 30 }, (_, i) => (
                <GlassMenuItem key={i}>Thing {i}</GlassMenuItem>
              ))}
            </GlassMenuContent>
          </GlassMenu>
        }
      />
    }
  />
)
/** A trail as the way back, on a phone. */
export const Trail = () => (
  <GlassPageHeader
    title="Ushguli"
    back={
      <GlassBreadcrumb>
        {['Trips', 'Georgia', 'Svaneti', 'Day four'].map((name) => (
          <GlassBreadcrumbItem key={name} href="#main">
            {name}
          </GlassBreadcrumbItem>
        ))}
      </GlassBreadcrumb>
    }
    actions={<GlassSoftButton size="lg">Share</GlassSoftButton>}
  />
)
