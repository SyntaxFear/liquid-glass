import * as React from 'react'
import { type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassNavigationMenu, GlassNavigationMenuItem, GlassNavigationMenuLink } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const q = ['How does it work?', 'Can I change my order?', 'Bus?']
const Q = new URLSearchParams(location.search)
const C: Record<string, (c: string) => ReactNode> = {
  acc: (c) => <GlassAccordion className={c}><GlassAccordionList>{q.map((x) => <GlassAccordionItem key={x} value={x}><GlassAccordionTrigger>{x}</GlassAccordionTrigger><GlassAccordionContent>Three days in the city.</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></GlassAccordion>,
  tiles: (c) => <GlassAccordion variant="tiles" className={c}>{q.map((x) => <GlassAccordionItem key={x} value={x}><GlassAccordionTrigger>{x}</GlassAccordionTrigger><GlassAccordionContent>Three days in the city.</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>,
  carousel: (c) => <GlassCarousel aria-label="c" className={c}><GlassCarouselSlides>{[1, 2, 3].map((i) => <GlassCarouselItem key={i}><div className="h-20 rounded-2xl bg-teal-700" /></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>,
  stepper: (c) => <GlassStepper aria-label="s" className={c} steps={['Address', 'Delivery', 'Payment'].map((v) => ({ value: v, label: v }))} />,
  pagination: (c) => <GlassPagination pages={9} className={c} />,
  table: (c) => <GlassTable className={c}><GlassTableHeader><GlassTableRow><GlassTableHead>Name</GlassTableHead><GlassTableHead>Price</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody><GlassTableRow><GlassTableCell>Tea</GlassTableCell><GlassTableCell>4</GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>,
  stats: (c) => <GlassStatGroup label="g" className={c}><GlassStat label="Users" value={1200} /><GlassStat label="Orders" value={32} /></GlassStatGroup>,
  timeline: (c) => <GlassTimeline aria-label="t" className={c} items={[{ title: 'Ordered', description: 'on Monday' }, { title: 'Sent' }] as any} />,
  kanban: (c) => <GlassKanban aria-label="k" className={c} columns={[{ value: 'a', label: 'To do' }, { value: 'b', label: 'Done' }] as any} cards={{ a: [], b: [] } as any} onCardsChange={() => {}} />,
  events: (c) => <GlassEventCalendar aria-label="e" className={c} events={[]} />,
  data: (c) => <GlassDataTable aria-label="d" className={c} columns={[{ key: 'n', label: 'Name' }] as any} rows={[{ id: 1, n: 'Tea' }] as any} />,
  compare: (c) => <GlassCompareSlider className={c} before={<div className="h-40 bg-red-400" />} after={<div className="h-40 bg-blue-400" />} />,
  tabbar: (c) => <div className="contents"><GlassTabBar aria-label="b" className={c} items={['Home', 'Me'].map((v) => ({ value: v, label: v, icon: <i /> })) as any} /></div>,
  marquee: (c) => <GlassMarquee className={c}><b>One</b><b>Two</b></GlassMarquee>,
  slide: (c) => <GlassSlideToConfirm className={c} onConfirm={() => {}}>Slide to pay</GlassSlideToConfirm>,
  nav: (c) => <GlassNavigationMenu className={c}>{['One', 'Two'].map((w) => <GlassNavigationMenuItem key={w}><GlassNavigationMenuLink href="#">{w}</GlassNavigationMenuLink></GlassNavigationMenuItem>)}</GlassNavigationMenu>,
  menubar: (c) => <GlassMenubar aria-label="m" className={c}>{['File', 'Edit'].map((w) => <GlassMenubarMenu key={w}><GlassMenubarTrigger>{w}</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem>x</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>)}</GlassMenubar>,
  toolbar: (c) => <GlassToolbar aria-label="t" className={c}><GlassToolbarButton label="Archive" /><GlassToolbarButton label="Delete" /></GlassToolbar>,
  crumb: (c) => <GlassBreadcrumb className={c}><GlassBreadcrumbItem href="#">Home</GlassBreadcrumbItem><GlassBreadcrumbItem>Now</GlassBreadcrumbItem></GlassBreadcrumb>,
}
// (Tailwind reads: w-fit w-max w-auto w-60 size-60 w-1/2 max-w-60 mx-auto)
class E extends (React.Component as any) { state = { e: '' }; static getDerivedStateFromError(e: any) { return { e: String(e.message) } } render() { const t: any = this; return t.state.e ? <pre>{t.state.e}</pre> : t.props.children } }
const only = Q.get('only')?.split(',')
export default function Fit() { const c = (Q.get('k') ?? '').replace(/_/g, ' '); return <div className="min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">{Object.keys(C).filter((k) => !only || only.includes(k)).map((k) => <div key={k} data-box={k} className={`mb-6 w-[600px] ${Q.get('flex') ? 'flex' : ''}`}>{(() => { const X: any = E; return <X>{C[k](c)}</X> })()}</div>)}</div> }
