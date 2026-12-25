// (For install.sh: install-check.cjs puts it in the new project as app/t/aschild/page.tsx, install-open.cjs opens it.)
// A page of the SERVER's: every part that takes `asChild`, on plain elements and on Next.js' <Link>, and the parts that look at
// what their children are. In `next dev` such an element comes in a wrapper (`react.lazy`).
import Link from 'next/link'
import type { ReactNode } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassControlButton, GlassControlCenter } from '@/components/liquid-glass/glass-control-center'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassFooter, GlassFooterBrand, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuItem, GlassNavigationMenuLink } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassStepper, GlassStepperPanel } from '@/components/liquid-glass/glass-stepper'
import { GlassToolbar, GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassLink, GlassProse, GlassText } from '@/components/liquid-glass/glass-typography'

/** `mine`: how many of the page's own elements are to be in it. */
const Case = ({ name, mine, children }: { name: string; mine: number; children: ReactNode }) => (
  <section data-demo={name} data-mine={mine}>
    {children}
  </section>
)

export default function Page() {
  return (
    <main className="flex flex-col items-start gap-6 p-8">
      <Case name="button" mine={2}>
        <GlassButton asChild><a href="/x" className="mine">Plan a trip</a></GlassButton>
        <GlassButton asChild><Link href="/x" className="mine">Plan a trip</Link></GlassButton>
      </Case>
      <Case name="soft-button" mine={2}>
        <GlassSoftButton asChild><a href="/x" className="mine">Plan a trip</a></GlassSoftButton>
        <GlassSoftButton asChild><Link href="/x" className="mine">Plan a trip</Link></GlassSoftButton>
      </Case>
      <Case name="navbar" mine={4}>
        <GlassNavbar>
          <GlassNavbarBrand asChild><a href="/" className="mine">Way</a></GlassNavbarBrand>
          <GlassNavbarLinks><GlassNavbarLink asChild current><a href="/x" className="mine">Trips</a></GlassNavbarLink><GlassNavbarLink asChild><Link href="/x" className="mine">Maps</Link></GlassNavbarLink></GlassNavbarLinks>
          <GlassNavbarActions><GlassNavbarAction asChild><a href="/x" className="mine">Sign in</a></GlassNavbarAction></GlassNavbarActions>
        </GlassNavbar>
      </Case>
      <Case name="navigation-menu" mine={2}>
        <GlassNavigationMenu aria-label="Menu">
          <GlassNavigationMenuItem><GlassNavigationMenuLink asChild><a href="/x" className="mine">Trips</a></GlassNavigationMenuLink></GlassNavigationMenuItem>
          <GlassNavigationMenuItem><GlassNavigationMenuLink asChild><Link href="/x" className="mine">Maps</Link></GlassNavigationMenuLink></GlassNavigationMenuItem>
        </GlassNavigationMenu>
      </Case>
      <Case name="breadcrumb" mine={2}>
        <GlassBreadcrumb>
          <GlassBreadcrumbItem asChild><a href="/x" className="mine">Trips</a></GlassBreadcrumbItem>
          <GlassBreadcrumbItem asChild><Link href="/x" className="mine">Georgia</Link></GlassBreadcrumbItem>
          <GlassBreadcrumbItem>Day two</GlassBreadcrumbItem>
        </GlassBreadcrumb>
      </Case>
      {/* (Two: the one that is folded away stands out of sight as well, to be measured.) */}
      <Case name="breadcrumb-folded" mine={2}>
        <GlassBreadcrumb maxItems={2}>
          <GlassBreadcrumbItem asChild><a href="/x" className="mine">Trips</a></GlassBreadcrumbItem>
          <GlassBreadcrumbItem asChild><a href="/x" className="mine" data-late="">Georgia</a></GlassBreadcrumbItem>
          <GlassBreadcrumbItem>Day two</GlassBreadcrumbItem>
        </GlassBreadcrumb>
      </Case>
      <Case name="item" mine={2}>
        <GlassItemGroup aria-label="People"><GlassItem asChild title="Ana"><a href="/x" className="mine" /></GlassItem><GlassItem asChild title="Kofi"><Link href="/x" className="mine" /></GlassItem></GlassItemGroup>
      </Case>
      <Case name="sidebar" mine={3}>
        <GlassSidebarProvider storageKey="aschild" className="h-60">
          <GlassSidebar><GlassSidebarContent><GlassSidebarMenu>
            <GlassSidebarMenuItem><GlassSidebarMenuButton asChild><a href="/x" className="mine">Inbox</a></GlassSidebarMenuButton></GlassSidebarMenuItem>
            <GlassSidebarMenuItem><GlassSidebarMenuButton asChild tooltip="Crew"><Link href="/x" className="mine">Crew</Link></GlassSidebarMenuButton></GlassSidebarMenuItem>
          </GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
          <GlassSidebarTrigger asChild><button type="button" className="mine">Fold</button></GlassSidebarTrigger>
        </GlassSidebarProvider>
      </Case>
      <Case name="tooltip" mine={2}>
        <GlassTooltip><GlassTooltipTrigger asChild><a href="/x" className="mine">Plan</a></GlassTooltipTrigger><GlassTooltipContent>A trip</GlassTooltipContent></GlassTooltip>
        <GlassTooltip><GlassTooltipTrigger asChild><GlassButton asChild><a href="/x" className="mine">Plan</a></GlassButton></GlassTooltipTrigger><GlassTooltipContent>A trip</GlassTooltipContent></GlassTooltip>
      </Case>
      <Case name="hover-card" mine={1}>
        <GlassHoverCard><GlassHoverCardTrigger asChild><a href="/x" className="mine">Ana</a></GlassHoverCardTrigger><GlassHoverCardContent>Ana</GlassHoverCardContent></GlassHoverCard>
      </Case>
      <Case name="dialog" mine={1}>
        <GlassDialog><GlassDialogTrigger asChild><button type="button" className="mine">Open</button></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Trip</GlassDialogTitle></GlassDialogContent></GlassDialog>
      </Case>
      <Case name="sheet" mine={1}>
        <GlassSheet><GlassSheetTrigger asChild><button type="button" className="mine">Open</button></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Trip</GlassSheetTitle></GlassSheetContent></GlassSheet>
      </Case>
      <Case name="popconfirm" mine={1}>
        <GlassPopconfirm asChild title="Leave?"><button type="button" className="mine">Leave</button></GlassPopconfirm>
      </Case>
      <Case name="emoji-picker" mine={1}>
        <GlassEmojiPicker asChild aria-label="Add an emoji"><button type="button" className="mine">Add</button></GlassEmojiPicker>
      </Case>
      <Case name="collapsible" mine={1}>
        <GlassCollapsible defaultOpen><GlassCollapsibleTrigger asChild><button type="button" className="mine">More</button></GlassCollapsibleTrigger><GlassCollapsibleContent>Words</GlassCollapsibleContent></GlassCollapsible>
      </Case>
      <Case name="context-menu" mine={1}>
        <GlassContextMenu><GlassContextMenuTrigger asChild><div className="mine" tabIndex={0}>A picture</div></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem>Copy</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
      </Case>
      <Case name="menu" mine={1}>
        <GlassMenu><GlassMenuTrigger asChild><button type="button" className="mine">Menu</button></GlassMenuTrigger><GlassMenuContent><GlassMenuItem asChild><a href="/x" className="mine" data-late="">A link</a></GlassMenuItem></GlassMenuContent></GlassMenu>
      </Case>
      <Case name="dropdown-menu" mine={1}>
        <GlassDropdownMenu><GlassDropdownMenuTrigger asChild><button type="button" className="mine">Menu</button></GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem><b data-late="">One</b></GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
      </Case>
      <Case name="toolbar" mine={2}>
        <GlassToolbar aria-label="Tools"><GlassToolbarButton asChild label="Help"><a href="/x" className="mine" /></GlassToolbarButton><GlassToolbarButton asChild label="Maps" icon={<i>m</i>}><Link href="/x" className="mine" /></GlassToolbarButton></GlassToolbar>
      </Case>
      <Case name="input-group" mine={1}>
        <GlassInputGroup><GlassInputGroupInput aria-label="Place" /><GlassInputGroupButton asChild><a href="/x" className="mine">Map</a></GlassInputGroupButton></GlassInputGroup>
      </Case>
      <Case name="message" mine={1}>
        <GlassMessageAction asChild label="Copy"><button type="button" className="mine">c</button></GlassMessageAction>
      </Case>
      <Case name="typography" mine={3}>
        <GlassText asChild><h2 className="mine">Words</h2></GlassText>
        <GlassLink asChild><Link href="/x" className="mine">A link</Link></GlassLink>
        <GlassProse asChild><article className="mine"><p>Words</p></article></GlassProse>
      </Case>
      {/* Each of the two is a body of its own, and the row round them is none. */}
      <Case name="button-group" mine={2}>
        <GlassButtonGroup aria-label="All">
          <GlassButtonGroup aria-label="One"><GlassButtonGroupItem asChild><a href="/x" className="mine">A</a></GlassButtonGroupItem></GlassButtonGroup>
          <GlassButtonGroup aria-label="Two"><GlassButtonGroupItem asChild><Link href="/x" className="mine">B</Link></GlassButtonGroupItem></GlassButtonGroup>
        </GlassButtonGroup>
      </Case>
      {/* The dot of the first is cut out of the second, in a link as without one. */}
      <Case name="avatar-group" mine={2}>
        <GlassAvatarGroup data-people="linked"><a href="/x" className="mine" aria-label="Ana"><GlassAvatar name="Ana B" status="online" /></a><a href="/x" className="mine" aria-label="Kofi"><GlassAvatar name="Kofi M" /></a></GlassAvatarGroup>
        <GlassAvatarGroup data-people="bare"><GlassAvatar name="Ana B" status="online" /><GlassAvatar name="Kofi M" /></GlassAvatarGroup>
      </Case>
      <Case name="chip-group" mine={0}>
        <GlassChipGroup aria-label="Marks"><GlassChip>A</GlassChip><GlassChip>B</GlassChip></GlassChipGroup>
      </Case>
      <Case name="stat-group" mine={0}>
        <GlassStatGroup><GlassStat label="Nights" value={12} /><GlassStat label="Huts" value={4} /><GlassStat label="Passes" value={3} /></GlassStatGroup>
      </Case>
      {/* (A fixed time needs no <Suspense>: its page says so.) */}
      <Case name="number-ticker" mine={0}>
        <GlassNumberTicker until="2099-06-01T09:00" />
      </Case>
      <Case name="stepper" mine={1}>
        <GlassStepper aria-label="Trip" steps={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} defaultValue="a"><GlassStepperPanel value="a"><p className="mine">First</p></GlassStepperPanel><GlassStepperPanel value="b"><p>Second</p></GlassStepperPanel></GlassStepper>
      </Case>
      <Case name="dock" mine={2}>
        <GlassDock aria-label="Apps"><GlassDockItem label="Trips" icon={<b>T</b>} asChild><a href="/x" className="mine" /></GlassDockItem><GlassDockItem label="Maps" icon={<b>M</b>} asChild><Link href="/x" className="mine" /></GlassDockItem></GlassDock>
      </Case>
      <Case name="control-center" mine={2}>
        <GlassControlCenter aria-label="Controls"><GlassControlButton label="Trips" icon={<b>T</b>} asChild><a href="/x" className="mine" /></GlassControlButton><GlassControlButton label="Maps" icon={<b>M</b>} asChild><Link href="/x" className="mine" /></GlassControlButton></GlassControlCenter>
      </Case>
      <Case name="footer" mine={3}>
        <GlassFooter><GlassFooterBrand asChild><Link href="/x" className="mine">Tide</Link></GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Kit"><GlassFooterLink asChild><Link href="/x" className="mine">A</Link></GlassFooterLink><GlassFooterLink asChild><a href="/x" className="mine">B</a></GlassFooterLink></GlassFooterGroup></GlassFooterLinks></GlassFooter>
      </Case>
      <Case name="icon-picker" mine={1}>
        <GlassIconPicker asChild aria-label="Choose an icon" icons={[{ name: 'star', icon: <b>S</b> }]}><button type="button" className="mine">Icon</button></GlassIconPicker>
      </Case>
      <Case name="page-header" mine={1}>
        <GlassPageHeader title="Svaneti" back={<GlassPageHeaderBack asChild><Link href="/x" className="mine">Trips</Link></GlassPageHeaderBack>} />
      </Case>
      <Case name="sign-in-buttons" mine={2}>
        <GlassSignInButtons><GlassSignInButton value="a" icon={<b>A</b>} asChild><Link href="/x" className="mine">Work</Link></GlassSignInButton><GlassSignInButton value="b" icon={<b>B</b>} asChild><a href="/x" className="mine">Home</a></GlassSignInButton></GlassSignInButtons>
      </Case>
      <Case name="quick-look" mine={1}>
        <GlassQuickLook files={[{ name: 'a.txt', size: 3, src: '/a.txt' }]}><GlassQuickLookItem index={0} asChild><button type="button" className="mine">Look</button></GlassQuickLookItem></GlassQuickLook>
      </Case>
    </main>
  )
}
