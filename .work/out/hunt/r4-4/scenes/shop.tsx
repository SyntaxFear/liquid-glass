import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { InboxIcon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassTabs, GlassButton, GlassPanel } from '@/components/liquid-glass'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassStepper, GlassStepperNext, GlassStepperPanel } from '@/components/liquid-glass/glass-stepper'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionList } from '@/components/liquid-glass/glass-accordion'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
const P = 'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.'
// Everything here changes its content at a press: from many to one to none and back.
export default function Shop() {
  const [n, setN] = useState(6)
  const list = Array.from({ length: n }, (_, i) => 'Item ' + (i + 1))
  const [tab, setTab] = useState('Item 1'), [step, setStep] = useState('Item 3'), [wide, setWide] = useState(true)
  return <div className="min-h-dvh bg-white pb-28 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#">Shop</GlassNavbarBrand><GlassNavbarLinks>{list.map((w) => <GlassNavbarLink key={w} href="#" current={w === tab} onClick={(e) => (e.preventDefault(), setTab(w))}>{w}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction>Cart</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <div className="flex flex-wrap gap-2 p-4">{[6, 1, 0, 14].map((k) => <GlassButton size="sm" key={k} onClick={() => setN(k)}>{'n' + k}</GlassButton>)}<GlassButton size="sm" onClick={() => setWide(!wide)}>width</GlassButton></div>
    <GlassTableOfContents from="#t" hash={false} variant="pill" className="top-20" />
    <div data-w className="flex flex-col gap-5 p-4" style={{ width: wide ? undefined : 300 }}>
      <div data-k="crumb"><GlassBreadcrumb>{list.map((x) => <GlassBreadcrumbItem key={x} href="#">{x}</GlassBreadcrumbItem>)}</GlassBreadcrumb></div>
      <div data-k="tabs"><GlassTabs aria-label="t" size="sm" value={tab} onValueChange={setTab} options={list.slice(0, 4).map((v) => ({ value: v, label: v }))} /></div>
      <div data-k="page"><GlassPagination total={n * 10} pageSize={10} /></div>
      <div data-k="step"><GlassStepper aria-label="s" value={step} onValueChange={setStep} steps={list.slice(0, 5).map((v) => ({ value: v, label: v }))}>{list.map((v) => <GlassStepperPanel key={v} value={v}>{v} {P}</GlassStepperPanel>)}<GlassStepperNext size="sm" /></GlassStepper></div>
      <div data-k="car"><GlassCarousel aria-label="c" slideSize="160px"><GlassCarouselSlides>{list.map((x) => <GlassCarouselItem key={x}><div className="grid h-20 place-items-center rounded-2xl bg-teal-700 text-white">{x}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></div>
      <div data-k="marq"><GlassMarquee>{list.map((x) => <b key={x}>{x}</b>)}</GlassMarquee></div>
      <div data-k="scroll"><GlassScrollArea aria-label="s" orientation="horizontal" arrows contentClassName="gap-3">{list.map((x) => <div key={x} className="grid h-14 w-28 shrink-0 place-items-center rounded-xl bg-amber-700 text-white">{x}</div>)}</GlassScrollArea></div>
      <div data-k="scrollv"><GlassPanel><GlassScrollArea aria-label="v" className="max-h-28" contentClassName="p-3">{list.map((x) => <p key={x}>{x}</p>)}</GlassScrollArea></GlassPanel></div>
      <div data-k="acc"><GlassAccordion><GlassAccordionList>{list.slice(0, 3).map((x) => <GlassAccordionItem key={x} value={x}><GlassAccordionTrigger>{x}</GlassAccordionTrigger><GlassAccordionContent>{P}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></GlassAccordion></div>
      <div data-k="res" className="h-24"><GlassPanel className="h-full"><GlassResizablePanels>{list.slice(0, 3).flatMap((x, i) => [i > 0 && <GlassResizableHandle key={x + 'h'} />, <GlassResizablePanel key={x} id={x} className="p-3">{x}</GlassResizablePanel>])}</GlassResizablePanels></GlassPanel></div>
      <article id="t">{list.map((x) => <section key={x}><h2 className="mt-4 text-lg font-semibold">{x}</h2><p>{P} {P} {P}</p></section>)}</article>
    </div>
    <div className="fixed inset-x-0 bottom-3 flex justify-center"><GlassTabBar aria-label="b" items={list.slice(0, 4).map((v) => ({ value: v, label: v, icon: <HugeiconsIcon icon={UserIcon} /> })) as any} /></div>
  </div>
}
