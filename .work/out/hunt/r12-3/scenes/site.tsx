import * as React from 'react'
import { useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Search01Icon, EllipsisIcon, Share08Icon, HeartIcon, Delete02Icon, FolderInputIcon, MusicNote03Icon, LibraryIcon, UserIcon, Camera01Icon, Note01Icon, ChevronDownIcon, TextBoldIcon, TextItalicIcon, Link01Icon, AlarmClockIcon } from '@hugeicons/core-free-icons'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarActions, GlassNavbarAction, GlassNavbarMenu } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuItem, GlassNavigationMenuTrigger, GlassNavigationMenuContent, GlassNavigationMenuLink } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription, GlassPopoverTrigger, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupButton } from '@/components/liquid-glass/glass-input-group'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassToolbar, GlassToolbarGroup, GlassToolbarToggle, GlassToolbarButton, GlassToolbarSelect } from '@/components/liquid-glass/glass-toolbar'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls } from '@/components/liquid-glass/glass-carousel'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogDescription } from '@/components/liquid-glass/glass-dialog'

const I = (i: any) => <HugeiconsIcon icon={i} />
const pic = (h: number, d = 0) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="hsl(${h} 60% ${78 - d}%)"/><stop offset="1" stop-color="hsl(${h + 40} 60% ${55 - d}%)"/></linearGradient></defs><rect width="640" height="420" fill="url(#g)"/><circle cx="470" cy="110" r="52" fill="hsl(45 95% ${85 - d}%)"/><path d="M0 300 140 170 240 260 380 130 520 270 640 200V420H0Z" fill="hsl(${h + 60} 40% ${38 - d / 2}%)"/><path d="M0 360 200 300 420 370 640 310V420H0Z" fill="hsl(${h + 80} 45% ${25 - d / 3}%)"/></svg>`)}`
const places = ['Tbilisi', 'Batumi', 'Bergen', 'Kyoto', 'Lisbon', 'Cusco', 'Hobart', 'Oaxaca', 'Puglia', 'Azores'].map((c) => ({ value: c.toLowerCase(), label: c }))
const crew: any = { ana: { name: 'Ana Beridze', role: 'Mountain guide', about: 'Grew up in Stepantsminda and has walked to the glacier more than two hundred times.' }, kofi: { name: 'Kofi Mensah', role: 'Cook', about: 'Two pots, one fire, and nobody has gone to bed hungry yet.' }, yuki: { name: 'Yuki Tanaka', role: 'Photographer', about: 'Up before the sun.' } }
const trips = Array.from({ length: 24 }, (_, i) => ({ id: i, guest: ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz'][i % 6], trip: ['Kazbek on foot', 'Tbilisi to Batumi', 'Wine in Kakheti', 'Svaneti towers'][i % 4], nights: 2 + (i % 6), total: 300 + i * 83, status: ['Paid', 'Due', 'Late'][i % 3], tone: ['green', 'orange', 'red'][i % 3] as any }))
const months = Array.from({ length: 12 }, (_, i) => ({ month: `2026-${String(i + 1).padStart(2, '0')}-01`, nights: [212, 268, 241, 356, 402, 538, 694, 721, 563, 418, 297, 455][i] }))
const person = (p: any) => <div className="flex flex-col gap-3"><div className="flex items-center gap-3"><GlassAvatar aria-hidden name={p.name} size="lg" /><div className="min-w-0"><p className="truncate font-semibold">{p.name}</p><p className="text-sm opacity-70">{p.role}</p></div></div><p className="text-sm">{p.about}</p></div>
const RowMenu = ({ name }: any) => <GlassMenu><GlassMenuTrigger aria-label={'More for ' + name} className="w-12 px-0">{I(EllipsisIcon)}</GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem>{I(HeartIcon)}Save to library</GlassMenuItem><GlassMenuItem>{I(Share08Icon)}Share</GlassMenuItem><GlassMenuSub><GlassMenuSubTrigger>{I(FolderInputIcon)}Move to</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem>Favourites</GlassMenuItem><GlassMenuItem>Archive</GlassMenuItem></GlassMenuSubContent></GlassMenuSub><GlassMenuSeparator /><GlassMenuItem destructive>{I(Delete02Icon)}Delete</GlassMenuItem></GlassMenuContent></GlassMenu>
const Tip = ({ label, children }: any) => <GlassTooltip><GlassTooltipTrigger asChild>{children}</GlassTooltipTrigger><GlassTooltipContent>{label}</GlassTooltipContent></GlassTooltip>
const para = ['The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.', 'By car it is five hours, six with the stop for bread in Surami, which nobody has ever managed to skip.', 'Wooden balconies, cats, a bakery under every second window. It is quiet by eleven and awake by six.']

export default function Site() {
  const [sale, setSale] = useState(true), [range, setRange] = useState<any>('week'), [tab, setTab] = useState<any>('music'), [bold, setBold] = useState(true), [dt, setDt] = useState<any>('a')
  const phone = innerWidth < 640
  return (
    <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#111] dark:text-white" id="page">
      <GlassBanner open={sale} onOpenChange={setSale} dismissible tone="blue">Spring walks are open for booking</GlassBanner>
      <GlassNavbar className={sale ? 'top-14' : ''}>
        <GlassNavbarBrand href="#top">Wayfare</GlassNavbarBrand>
        <GlassNavigationMenu aria-label="Wayfare">
          <GlassNavigationMenuItem value="travel"><GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-80 sm:w-[27rem] sm:grid-cols-2">{['Routes', 'Stations', 'Passes', 'Guides'].map((x) => <GlassNavigationMenuLink key={x} href="#x" onClick={(e: any) => e.preventDefault()} description="Every line on one map">{x}</GlassNavigationMenuLink>)}</GlassNavigationMenuContent></GlassNavigationMenuItem>
          <GlassNavigationMenuItem value="help"><GlassNavigationMenuTrigger>Help</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-72">{['Ask us', 'Late trains'].map((x) => <GlassNavigationMenuLink key={x} href="#x" onClick={(e: any) => e.preventDefault()} description="People, six to midnight">{x}</GlassNavigationMenuLink>)}</GlassNavigationMenuContent></GlassNavigationMenuItem>
          <GlassNavigationMenuItem><GlassNavigationMenuLink href="#prices" onClick={(e: any) => e.preventDefault()}>Prices</GlassNavigationMenuLink></GlassNavigationMenuItem>
        </GlassNavigationMenu>
        <GlassNavbarActions><Tip label="Search the site"><GlassNavbarAction aria-label="Search">{I(Search01Icon)}</GlassNavbarAction></Tip><GlassNavbarAction variant="solid" onClick={() => toast.success('Booked', { description: 'We have written to you.', action: { label: 'Undo', onAction() {} } })}>Book</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>

      <section id="hero" className="relative isolate mx-auto mt-4 max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[32px]">
          <img src={pic(200)} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
          <div className="flex flex-col gap-6 px-5 pt-16 pb-10 text-white sm:px-10 sm:pt-24">
            <h1 className="max-w-xl text-4xl font-semibold text-balance drop-shadow sm:text-6xl">Walk somewhere you cannot drive</h1>
            <div className="grid gap-3 sm:grid-cols-[1fr_1.4fr_auto]">
              <GlassSelect id="where" label="Where to" placeholder="Where to" className="w-full" options={places} />
              <GlassDateRangePicker aria-label="When" size="lg" nights className="w-full" />
              <GlassButton size="lg" id="go">Find a walk</GlassButton>
            </div>
            <div className="flex flex-wrap items-center gap-3"><GlassPopover><GlassPopoverTrigger id="pop">{I(AlarmClockIcon)}Remind me</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind me</GlassPopoverTitle><GlassPopoverDescription>We will send one notification, then leave you alone.</GlassPopoverDescription><div className="flex flex-col gap-1.5">{['In an hour', 'Tonight at 8', 'Tomorrow morning'].map((l) => <GlassPopoverClose key={l} className="justify-start px-4">{l}</GlassPopoverClose>)}</div></GlassPopoverContent></GlassPopover>
              <GlassDropdownMenu><GlassDropdownMenuTrigger id="drop" className="h-12 px-6">Options{I(ChevronDownIcon)}</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Rename</GlassDropdownMenuItem><GlassDropdownMenuItem>Duplicate</GlassDropdownMenuItem><GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
              <Tip label="Share this page"><GlassButton size="lg" id="share" className="w-12 !px-0" aria-label="Share">{I(Share08Icon)}</GlassButton></Tip></div>
          </div>
        </div>
      </section>

      <section id="stats" className="mx-auto max-w-6xl px-4 py-16"><GlassStatGroup aria-label="Last year"><GlassStat label="Walks" value={1284} change={0.12} /><GlassStat label="Guides" value={48} change={0.04} /><GlassStat label="Lost socks" value={317} change={-0.21} goodWhen="down" /></GlassStatGroup>
        <div className="mt-8 flex flex-wrap items-center gap-4"><GlassTabs aria-label="Range" size={phone ? 'sm' : 'lg'} value={range} onValueChange={setRange} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} /><GlassAvatarGroup total={9} aria-label="On this trip">{Object.values(crew).map((p: any) => <GlassAvatar key={p.name} name={p.name} />)}</GlassAvatarGroup><GlassBadge>New</GlassBadge></div>
        <div className="mt-8 max-w-xl"><GlassLineChart aria-label="Nights booked" data={months} x="month" xLabel="Month" series={[{ key: 'nights', label: 'Nights' }]} /></div></section>

      <section id="slides" className="mx-auto max-w-6xl px-4 pb-16"><h2 className="mb-4 text-2xl font-semibold">This season</h2><GlassCarousel aria-label="This season" slideSize="min(80cqw, 420px)"><GlassCarouselSlides fade>{[200, 20, 120, 280, 330].map((h, i) => <GlassCarouselItem key={h}><div className="relative overflow-hidden rounded-3xl"><img src={pic(h)} alt="" draggable={false} className="aspect-[3/2] w-full object-cover" /><div className="absolute inset-x-3 bottom-3 flex justify-between"><GlassButton size="sm">See it</GlassButton><RowMenu name={'slide ' + i} /></div></div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></section>

      <section id="article" className="mx-auto flex max-w-6xl gap-10 px-4 pb-16">
        <div className="min-w-0 max-w-2xl flex-1">
          <GlassTableOfContents from="#text" variant="pill" hash={false} className="top-32 lg:hidden" />
          <GlassHoverCard><GlassProse id="text">
            <h2 className="scroll-mt-32" id="a1">Getting there</h2><p id="people">To Kazbek on Friday, with <GlassHoverCardTrigger href="#ana" payload={crew.ana}>Ana</GlassHoverCardTrigger>, <GlassHoverCardTrigger href="#kofi" payload={crew.kofi}>Kofi</GlassHoverCardTrigger> and <GlassHoverCardTrigger href="#yuki" payload={crew.yuki}>Yuki</GlassHoverCardTrigger>. {para[0]}</p><p>{para[1]}</p>
            <img src={pic(20)} alt="" className="w-full" /><h2 className="scroll-mt-32">Where to sleep</h2><p>{para[2]} {para[0]}</p><blockquote><p>Ask for a room at the back.</p></blockquote><p>{para[1]} {para[2]}</p>
            <h3 className="scroll-mt-32">By the sea</h3><p>{para.join(' ')}</p><ul><li>Shoes you can swim in</li><li>Bread</li></ul><h2 className="scroll-mt-32">When it rains</h2><p>{para.join(' ')}</p><p>{para.join(' ')}</p>
          </GlassProse><GlassHoverCardContent>{(p: any) => person(p)}</GlassHoverCardContent></GlassHoverCard>
        </div>
        <GlassTableOfContents from="#text" hash={false} className="sticky top-36 w-48 self-start max-lg:hidden" />
      </section>

      <section id="table" className="mx-auto max-w-6xl px-4 pb-16"><div className="sticky top-32 z-10 mb-4"><GlassToolbar aria-label="Rows" className="w-auto justify-items-start"><GlassToolbarSelect label="Style" options={[{ value: 'title', label: 'Title' }, { value: 'body', label: 'Body' }]} defaultValue="body" /><GlassToolbarGroup label="Letters"><GlassToolbarToggle label="Bold" icon={I(TextBoldIcon)} pressed={bold} onPressedChange={setBold} /><GlassToolbarToggle label="Italic" icon={I(TextItalicIcon)} /><GlassToolbarButton label="Link" icon={I(Link01Icon)} /></GlassToolbarGroup></GlassToolbar></div>
        <GlassTable stickyHeader className="max-h-[32rem]" aria-label="Bookings"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead>Trip</GlassTableHead><GlassTableHead>Status</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead><GlassTableHead><span className="sr-only">More</span></GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{trips.slice(0, 14).map((t) => <GlassTableRow key={t.id}><GlassTableCell className="font-medium">{t.guest}</GlassTableCell><GlassTableCell>{t.trip}</GlassTableCell><GlassTableCell><GlassChip size="sm" tone={t.tone} dot>{t.status}</GlassChip></GlassTableCell><GlassTableCell numeric>${t.total}</GlassTableCell><GlassTableCell><RowMenu name={t.id} /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
        <GlassPagination className="mt-4" total={90} pageSize={9} defaultPage={3} /></section>

      <section id="dark" data-theme="dark" className="bg-[#14181f] py-16 text-white"><div className="mx-auto flex max-w-6xl flex-col gap-6 px-4"><h2 className="text-3xl font-semibold">On dark ground</h2><div className="flex flex-wrap items-center gap-3"><GlassButton size="lg">Read on</GlassButton><RowMenu name="dark" /><GlassSelect id="darksel" label="City" placeholder="City" options={places} className="w-56" /><Tip label="Save it for later"><GlassButton id="darktip" size="lg" className="w-12 !px-0" aria-label="Save">{I(HeartIcon)}</GlassButton></Tip><GlassButtonGroup aria-label="Zoom"><GlassButtonGroupItem>In</GlassButtonGroupItem><GlassButtonGroupItem>Out</GlassButtonGroupItem></GlassButtonGroup><GlassInput aria-label="Mail" placeholder="you@post.com" className="w-60" /></div>
        <div className="flex flex-wrap items-center gap-8"><Switch label="Night trains" checked={bold} onChange={setBold} /><Checkbox label="With breakfast" /><div className="w-64"><RangeSlider label="Price" defaultValue={40} /></div></div>
        <GlassTabs aria-label="Dark range" value={dt} onValueChange={setDt} options={[{ value: 'a', label: 'North' }, { value: 'b', label: 'South' }, { value: 'c', label: 'East' }]} />
        <div className="grid gap-4 sm:grid-cols-2"><GlassPanel className="p-5"><b>Panel</b><p>{para[0]}</p><GlassButton size="sm" className="mt-3">Inside</GlassButton></GlassPanel><GlassCard className="p-5"><b>Card</b><p>{para[1]}</p></GlassCard></div></div></section>

      <section id="faq" className="mx-auto max-w-3xl px-4 py-16"><h2 className="mb-4 text-2xl font-semibold">Questions</h2><GlassAccordion variant="tiles">{['How long is it?', 'What do I bring?', 'And if it rains?'].map((q) => <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{para[2]}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion></section>

      <section id="tint" className="bg-[#fde68a] py-16"><div className="mx-auto grid max-w-3xl gap-4 px-4"><h2 className="text-2xl font-semibold">Write to us</h2><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" defaultValue="Ana" /><GlassFieldHint>As on your passport.</GlassFieldHint></GlassField><GlassField><GlassFieldLabel>City</GlassFieldLabel><GlassCombobox options={places} className="w-full" /></GlassField><GlassField><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker className="w-full" /></GlassField><GlassInputGroup className="w-full"><GlassInputGroupInput aria-label="Code" placeholder="Code" /><GlassInputGroupButton>Apply</GlassInputGroupButton></GlassInputGroup><GlassDialog><GlassDialogTrigger id="terms">Terms</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>The terms</GlassDialogTitle><GlassDialogDescription>{para[0]}</GlassDialogDescription><GlassHoverCard><p>Ask <GlassHoverCardTrigger href="#ana" payload={crew.ana}>Ana in person</GlassHoverCardTrigger>.</p><GlassHoverCardContent>{(p: any) => person(p)}</GlassHoverCardContent></GlassHoverCard><GlassSelect label="In dialog" placeholder="In dialog" options={places} className="mt-3 w-full" /></GlassDialogContent></GlassDialog></div></section>

      <footer id="foot" className="bg-[#f5f5f4] px-4 pt-12 pb-32"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4"><p className="text-sm">Wayfare, Tbilisi</p><GlassSelect id="lang" label="Language" defaultValue="en" options={[{ value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }, { value: 'fr', label: 'Français' }]} className="w-44" /><Tip label="Last thing on the page"><GlassButton id="last" size="lg">Up</GlassButton></Tip><RowMenu name="foot" /></div></footer>
      {phone ? <GlassTabBar className="fixed! inset-x-0 bottom-4 z-20 mx-auto" aria-label="Main" items={[{ value: 'music', label: 'Walks', icon: I(MusicNote03Icon) }, { value: 'library', label: 'Library', icon: I(LibraryIcon) }, { value: 'saved', label: 'Saved', icon: I(HeartIcon) }, { value: 'you', label: 'You', icon: I(UserIcon) }] as any} value={tab} onValueChange={setTab} />
        : <GlassFloatingActionButton label="Add" material="tinted" buttonClassName="bg-[#0088ff] text-white" actions={[{ label: 'Photo', icon: I(Camera01Icon), onSelect() {} }, { label: 'Note', icon: I(Note01Icon), onSelect() {} }]} />}
      <GlassToaster />
    </div>
  )
}
