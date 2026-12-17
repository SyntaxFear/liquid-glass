// @ts-nocheck
import * as React from 'react'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem } from '@/components/liquid-glass/glass-carousel'
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassResizablePanels, GlassResizablePanel, GlassResizableHandle } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent } from '@/components/liquid-glass/glass-popover'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
const all = import.meta.glob('../../src/docs/demos/*.tsx')
const q = new URLSearchParams(location.search), [box, name, dir] = (q.get('at') ?? '').split('~')
document.documentElement.dir = dir || 'ltr'
const localIso = (h) => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}T${String(h).padStart(2, '0')}:00` }
const own = {
  cal: () => { const d = new Date(), t = (h) => { const x = new Date(d); x.setHours(h, 0, 0, 0); return x.toISOString() }; const [v, set] = React.useState([{ value: 'a', label: 'Standup', start: localIso(Math.min(21, new Date().getHours() + 1)), end: localIso(Math.min(21, new Date().getHours() + 1) + 1) }]); return <div className="h-[420px] w-full"><GlassEventCalendar events={v} onEventsChange={set} defaultView="day" className="h-full w-full" /></div> },
  ownrows: () => { const [v, set] = React.useState(['Alpha', 'Beta', 'Gamma', 'Delta', 'Eps'].map((x) => ({ value: x, label: x }))); return <GlassSortableList label="Rows" className="w-full" items={v} onItemsChange={set} onReorder={set} handle={false} /> },
  split: () => <div className="h-60 w-full"><GlassResizablePanels><GlassResizablePanel defaultSize={50}><p>One</p></GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel defaultSize={50}><p>Two</p></GlassResizablePanel></GlassResizablePanels></div>,
}
const Demo = own[name] ?? React.lazy(all[`../../src/docs/demos/${name}.tsx`])
const D = () => <React.Suspense fallback={null}><Demo /></React.Suspense>
const B = {
  plain: () => <div className="p-6" data-box=""><D /></div>,
  sheet: () => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><D /></GlassSheetContent></GlassSheet>,
  side: () => <GlassSheet defaultOpen side="end"><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><D /></GlassSheetContent></GlassSheet>,
  start: () => <GlassSheet defaultOpen side="start"><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><D /></GlassSheetContent></GlassSheet>,
  dialog: () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle><D /></GlassDialogContent></GlassDialog>,
  carousel: () => <div className="p-2" data-box=""><GlassCarousel aria-label="Slides" className="w-full"><GlassCarouselSlides>{[0, 1, 2].map((i) => <GlassCarouselItem key={i}><GlassCard className="w-full p-4">{i === 0 ? <D /> : <p className="h-60">Slide {i}</p>}</GlassCard></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel></div>,
  accordion: () => <div className="p-6" data-box=""><GlassAccordion defaultValue="a" type="single"><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>One</GlassAccordionTrigger><GlassAccordionContent><D /></GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion></div>,
  popover: () => <div className="p-6"><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-80"><D /></GlassPopoverContent></GlassPopover></div>,
  panel: () => <div className="h-[500px] p-4" data-box=""><GlassResizablePanels><GlassResizablePanel defaultSize={60}><D /></GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel defaultSize={40}><p>Two</p></GlassResizablePanel></GlassResizablePanels></div>,
  flex: () => <div className="flex gap-4 p-4" data-box=""><span>Label</span><D /></div>,
}
const X = B[box]
export const Box = () => <><i data-here="" /><X /></>
