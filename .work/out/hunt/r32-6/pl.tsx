import { useState } from 'react'
import { parts, PIC } from './parts'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselNext, GlassCarouselPrevious, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
export function Any() {
  const q = new URLSearchParams(location.search), C = parts[q.get('c')!], at = q.get('p') ?? 'page', on = !!q.get('on')
  const [tab, setTab] = useState(on ? 'b' : 'a')
  const it = <div data-mine=""><C /></div>
  if (at.startsWith('sheet')) return <><p>Page</p><GlassSheet side={at.split('-')[1] as any} defaultOpen={on}><GlassSheetTrigger data-go="">Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{it}</GlassSheetBody></GlassSheetContent></GlassSheet></>
  if (at === 'dialog') return <GlassDialog defaultOpen={on}><GlassDialogTrigger data-go="">Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{it}</GlassDialogContent></GlassDialog>
  if (at === 'popover') return <GlassPopover defaultOpen={on}><GlassPopoverTrigger data-go="">Open</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Title</GlassPopoverTitle>{it}</GlassPopoverContent></GlassPopover>
  if (at === 'tabs') return <div><span data-go="" onClick={() => setTab('b')}>go</span><GlassTabs aria-label="T" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} value={tab} onValueChange={setTab} /><div hidden={tab !== 'b'} className="mt-3">{it}</div></div>
  if (at === 'accordion') return <GlassAccordion className="w-full max-w-lg" defaultValue={on ? ['a'] : []}><GlassAccordionItem value="a"><GlassAccordionTrigger data-go="">Open</GlassAccordionTrigger><GlassAccordionContent>{it}</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
  if (at === 'collapsible') return <GlassCollapsible defaultOpen={on}><GlassCollapsibleTrigger data-go="">Open</GlassCollapsibleTrigger><GlassCollapsibleContent>{it}</GlassCollapsibleContent></GlassCollapsible>
  if (at === 'carousel') return <GlassCarousel aria-label="S" slideSize="80%"><GlassCarouselSlides>{[0, 1, 2].map((i) => <GlassCarouselItem key={i}><div className="min-h-60 rounded-[28px] bg-neutral-500/20 p-4">{i === 1 ? it : `Slide ${i}`}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls><GlassCarouselPrevious /><GlassCarouselIndicators /><GlassCarouselNext data-go="" /></GlassCarouselControls></GlassCarousel>
  if (at === 'fixed') return <div className="fixed inset-y-0 end-0 w-80 overflow-y-auto bg-white p-4 dark:bg-neutral-900" data-scroll=""><p className="h-40">Filters</p>{it}<div className="h-[900px]" /></div>
  if (at === 'nav') return <div><GlassNavbar className="sticky top-2 z-10"><GlassNavbarBrand href="#">Shop</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a">Trips</GlassNavbarLink></GlassNavbarLinks></GlassNavbar><div className="h-40" />{it}<div className="h-[1400px]" /></div>
  if (at === 'photo') return <div className="p-6" style={{ background: `url("${PIC}") center/cover` }}>{it}</div>
  if (at === 'wide') return <div style={{ width: +(q.get('w') ?? 300) }} data-box="" className="outline-1 outline-dashed outline-red-400">{it}</div>
  return it
}

import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
export function Site() { return <><Any /><GlassCookieConsent categories={[{ id: 'necessary', label: 'Necessary', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' }]} policy={<a href="#p">Privacy</a>} /></> }
