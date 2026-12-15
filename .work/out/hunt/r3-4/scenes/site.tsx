import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Camera01Icon, Compass01Icon, GiftIcon, Note01Icon, Tree06Icon } from '@hugeicons/core-free-icons'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassTabs, GlassCard } from '@/components/liquid-glass'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselNext, GlassCarouselPlay, GlassCarouselPrevious, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
const P = 'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning. By car it is five hours, six with the stop for bread in Surami, which nobody has ever managed to skip. Wooden balconies, cats, a bakery under every second window.'
const parts = ['Getting there', 'Where to sleep', 'What to eat', 'When it rains', 'Questions', 'More to read']
export default function Site() {
  const [at, setAt] = useState('Map'), [tab, setTab] = useState('day'), [page, setPage] = useState(3)
  const q = new URLSearchParams(location.search)
  const go = (name: string) => ({ href: '#g', current: name === at, onClick: (e: any) => (e.preventDefault(), setAt(name)) })
  return (
    <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassNavbar skipTo="#text" variant={(q.get('v') as any) ?? 'pill'} hideOnScroll={q.has('hide')}>
        <GlassNavbarBrand href="#g"><HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />Batumi</GlassNavbarBrand>
        <GlassNavigationMenu aria-label="Batumi">
          {['Visit', 'Shop'].map((w, i) => (
            <GlassNavigationMenuItem key={w}>
              <GlassNavigationMenuTrigger>{w}</GlassNavigationMenuTrigger>
              <GlassNavigationMenuContent className={i ? 'w-72' : 'w-80 sm:w-[27rem] sm:grid-cols-2'}>
                {(i ? ['Seeds', 'Books'] : ['The garden', 'Walks', 'Groups', 'Photographs']).map((n) => (
                  <GlassNavigationMenuLink key={n} {...go(n)} icon={<HugeiconsIcon icon={i ? GiftIcon : Tree06Icon} />} description="Open till dusk">{n}</GlassNavigationMenuLink>
                ))}
              </GlassNavigationMenuContent>
            </GlassNavigationMenuItem>
          ))}
          {['Map', 'Join'].map((n) => <GlassNavigationMenuItem key={n}><GlassNavigationMenuLink {...go(n)}>{n}</GlassNavigationMenuLink></GlassNavigationMenuItem>)}
        </GlassNavigationMenu>
        <GlassNavbarActions><GlassNavbarAction variant="solid">Tickets</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <div className="mx-auto max-w-4xl px-5 pt-6">
        <GlassBreadcrumb variant="glass">{['Home', 'Georgia', 'By the sea', 'Batumi in the rain and in the sun'].map((n) => <GlassBreadcrumbItem key={n} href="#b">{n}</GlassBreadcrumbItem>)}<GlassBreadcrumbItem>Guide</GlassBreadcrumbItem></GlassBreadcrumb>
        <h1 className="mt-6 text-4xl font-semibold">Batumi</h1>
        <div className="mt-6 flex gap-10">
          <div className="min-w-0 flex-1">
            <GlassTableOfContents from="#text" variant="pill" hash={false} className="top-20 md:hidden" />
            <article id="text" className="text-[15px] leading-6 text-pretty">
              {parts.map((t, i) => (
                <section key={t} className="mb-10">
                  <h2 className="scroll-mt-32 text-xl font-semibold md:scroll-mt-24">{t}</h2>
                  <p className="mt-2">{P}</p>
                  {i === 0 && <div className="mt-4"><GlassTabs aria-label="Range" value={tab} onValueChange={setTab} options={[{ value: 'day', label: 'By day' }, { value: 'night', label: 'By night' }, { value: 'sea', label: 'By sea' }]} /></div>}
                  {i === 1 && <div className="mt-4 rounded-2xl p-6" style={{ background: 'linear-gradient(#0a84ff,#0a84ff)' }}><GlassCard className="p-5"><b>Harbour House</b><p>Three nights, two guests</p></GlassCard></div>}
                  {i === 2 && <GlassReadMore lines={2} className="mt-4">{P + ' ' + P}</GlassReadMore>}
                  {i === 3 && <GlassScrollArea orientation="horizontal" arrows aria-label="Rooms" className="mt-4" contentClassName="gap-3">{['#0f766e', '#b45309', '#be123c', '#7e22ce', '#15803d', '#0a5fd6'].map((c) => <div key={c} className="h-28 w-44 shrink-0 rounded-2xl" style={{ background: c }} />)}</GlassScrollArea>}
                  {i === 4 && <GlassAccordion variant="tiles" className="mt-4">{['When does it open?', 'Who may come in for nothing at all, and with whom?', 'Is there a bus?'].map((n) => <GlassAccordionItem key={n} value={n}><GlassAccordionTrigger>{n}</GlassAccordionTrigger><GlassAccordionContent>{P}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>}
                </section>
              ))}
            </article>
          </div>
          <GlassTableOfContents from="#text" hash={false} className="top-24 w-44 self-start max-md:hidden" />
        </div>
      </div>
      <GlassCarousel aria-label="Rooms" slideSize="min(72cqw, 308px)"><GlassCarouselSlides>{['#0f766e', '#b45309', '#be123c', '#7e22ce'].map((c, i) => <GlassCarouselItem key={c}><div className="grid aspect-square place-items-center rounded-[20px] text-3xl text-white" style={{ background: c }}>{i + 1}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
      <div className="py-10"><GlassMarquee aria-label="Partners">{['Harbourline', 'Kite & Co', 'Old Bridge', 'Northlight', 'Meadow'].map((n) => <span key={n} className="text-xl font-semibold whitespace-nowrap">{n}</span>)}</GlassMarquee></div>
      <div className="flex justify-center px-5 pb-10"><GlassPagination pages={12} page={page} onPageChange={setPage} /></div>
      <GlassSeparator />
      <footer className="mx-auto max-w-4xl px-5 pt-8 pb-10 text-sm"><GlassPanel className="p-5"><p>Batumi guide</p><GlassSeparator className="my-3" /><p className="opacity-70">By hand</p></GlassPanel></footer>
      <GlassFloatingActionButton label="Add" material="tinted" buttonClassName="bg-[#0088ff] text-white dark:bg-[#0091ff]" actions={[{ label: 'Photo', icon: <HugeiconsIcon icon={Camera01Icon} />, onSelect() {} }, { label: 'Note', icon: <HugeiconsIcon icon={Note01Icon} />, onSelect() {} }, { label: 'Gift', icon: <HugeiconsIcon icon={GiftIcon} />, onSelect() {} }]} />
    </div>
  )
}
