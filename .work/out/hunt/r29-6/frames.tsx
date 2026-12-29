import { HugeiconsIcon } from '@hugeicons/react'
import { AnchorIcon, Bus01Icon, CakeIcon, CloudIcon, FishIcon, Home01Icon, Leaf01Icon, Sun01Icon, TentIcon, Train01Icon } from '@hugeicons/core-free-icons'
import { useState, type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

const w = (typeof window === 'undefined' ? {} : window) as any
w.sent ??= []; w.calls ??= []
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const I = (icon: any) => <HugeiconsIcon icon={icon} />
export const ICONS = [['home', Home01Icon], ['sun', Sun01Icon], ['leaf', Leaf01Icon], ['cloud', CloudIcon], ['fish', FishIcon], ['tent', TentIcon], ['bus', Bus01Icon], ['train', Train01Icon], ['anchor', AnchorIcon], ['cake', CakeIcon]].map(([name, icon]) => ({ name: name as string, icon: I(icon) }))
export const PLACES = [
  { value: 'asia', label: 'Asia', children: [{ value: 'jp', label: 'Japan', children: [{ value: 'kyo', label: 'Kyoto' }, { value: 'osa', label: 'Osaka' }] }, { value: 'in', label: 'India', children: [{ value: 'mum', label: 'Mumbai' }] }] },
  { value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'por', label: 'Porto' }] }] },
]
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#f3c9a5" d="M0 0h200v200H0z"/><circle cx="100" cy="100" r="50" fill="#2b7a99"/><path d="M80 80h40v40H80z" fill="#fff"/></svg>')}`
const say = (what: string) => (v: any) => void w.calls.push([what, v && typeof v === 'object' && 'strokes' in v ? v.strokes.length : v])
/** The parts. `o`: props the frame adds. */
export const PARTS: Record<string, (o: any) => ReactNode> = {
  icon: (o) => <GlassIconPicker icons={ICONS} onValueChange={say('icon')} {...o} />,
  iconpanel: (o) => <GlassIconPanel icons={ICONS} onValueChange={say('icon')} {...o} />,
  equalizer: ({ required, ...o }) => <GlassEqualizer className="w-full" onValueChange={say('eq')} onValueCommit={say('eqc')} {...o} />,
  drawing: (o) => <GlassDrawingCanvas onValueChange={say('draw')} {...o} />,
  cascader: (o) => <GlassCascader options={PLACES} className="w-full" onValueChange={say('casc')} {...o} />,
  recorder: (o) => <GlassShortcutRecorder className="w-full" onValueChange={say('rec')} {...o} />,
  font: (o) => <GlassFontPicker className="w-full" onValueChange={say('font')} {...o} />,
  like: ({ required, ...o }) => <GlassLikeButton count={4} onPressedChange={say('like')} {...o} />,
  keys: (o) => <><GlassInput inputMode="none" className="w-full" {...o} /><GlassVirtualKeyboard size="sm" className="mt-2 w-full" /></>,
  magnifier: () => <GlassMagnifier className="aspect-[3/2] max-w-md"><img src={pic} alt="A disc" /></GlassMagnifier>,
  dock: () => <GlassDock aria-label="Apps">{['Mail', 'Notes', 'Music', 'Maps', 'Shop'].map((l, i) => <GlassDockItem key={l} label={l} icon={ICONS[i].icon} badge={i} onSelect={() => say('dock')(l)} />)}</GlassDock>,
  testimonial: () => <GlassTestimonial name="Mateo Silva" description="Bike tours, Oaxaca" rating={5} lines={2} href="#mateo">I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus with one bar of signal, and the new booking was in my mail before the next stop. My guests never noticed that anything had moved.</GlassTestimonial>,
  product: () => <GlassProductCard title="Enamel mug" href="#mug" price={24} media={<img src={pic} alt="mug" />} onAdd={async () => { say('add')(1); await wait(400) }} className="max-w-64" />,
  spotlight: () => <GlassSpotlightCard className="p-5"><h3>Everywhere</h3><p>Your site stands in 34 cities.</p><GlassButton onClick={() => say('spot')(1)}>Try</GlassButton></GlassSpotlightCard>,
}
export const part = () => (typeof location === 'undefined' ? 'icon' : new URLSearchParams(location.search).get('d')!.split('/')[2])
export const FORM = /^(icon|iconpanel|equalizer|drawing|cascader|recorder|font|keys|like)$/
const Part = (o: any) => <div data-part="" className="contents">{PARTS[part()](o)}</div>
const Before = () => <GlassInput aria-label="Before" className="w-full" />
const After = () => <GlassInput aria-label="After" className="w-full" />
const Inner = () => <div data-inner="" className="flex flex-col gap-4 py-1"><Before /><Part {...(FORM.test(part()) ? { 'aria-label': 'Part' } : {})} /><After /></div>
const Lines = ({ n = 12 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-3">Line {i + 1} of the page.</p>)}</>

const Fields = ({ onSubmit }: any) => {
  const [off, setOff] = useState(false)
  const [times, setTimes] = useState(0)
  w.off = setOff
  return (
    <GlassForm className="max-w-md" onSubmit={onSubmit ?? (async (v: any) => { setTimes((n) => n + 1); w.sent.push(v); await wait(150); if (times === 0) return { part: 'The server says no.' } })}>
      <fieldset disabled={off} className="contents">
        <GlassField name="before"><GlassFieldLabel>Before</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
        <GlassField name="part" data-part=""><GlassFieldLabel>Part</GlassFieldLabel>{PARTS[part()]({ required: true })}<GlassFieldHint>A hint of some words.</GlassFieldHint><GlassFieldError match="valueMissing">It is missing.</GlassFieldError></GlassField>
        <GlassField name="after"><GlassFieldLabel>After</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
      </fieldset>
      <div className="flex items-center gap-3"><GlassFormMessage sent="Sent." /><GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit></div>
    </GlassForm>
  )
}
export const Form = () => <main className="p-4"><Fields /></main>
export const FormDialog = () => <main className="p-4"><GlassDialog defaultOpen><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>New place</GlassDialogTitle><Fields /></GlassDialogContent></GlassDialog></main>
export const FormSheet = () => <main className="p-4"><GlassSheet defaultOpen><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>New place</GlassSheetTitle><GlassSheetBody><Fields /><Lines /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Nav = () => <div className="min-h-screen"><GlassNavbar><GlassNavbarBrand href="#top">Shop</GlassNavbarBrand><GlassNavbarLinks aria-label="Shop"><GlassNavbarLink href="#a">One</GlassNavbarLink></GlassNavbarLinks></GlassNavbar><main className="mx-auto max-w-xl p-4"><Lines /><Fields /><Lines n={30} /></main></div>
export const Popover = () => <main className="p-4"><GlassButton>Else</GlassButton><GlassPopover defaultOpen><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Edit</GlassPopoverTitle><Inner /></GlassPopoverContent></GlassPopover></main>
export const Sheet = () => <main className="p-4"><GlassSheet defaultOpen><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><Lines n={5} /><Inner /><Lines /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Side = () => <main className="p-4"><GlassSheet defaultOpen side="right"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><Inner /><Lines /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Accordion = () => <main className="max-w-md p-4"><GlassAccordion defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>First</GlassAccordionTrigger><GlassAccordionContent><Inner /></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Second</GlassAccordionTrigger><GlassAccordionContent>Words</GlassAccordionContent></GlassAccordionItem></GlassAccordion></main>
export const Collapsible = () => <main className="max-w-md p-4"><GlassPanel className="p-2"><GlassCollapsible><GlassCollapsibleTrigger>More</GlassCollapsibleTrigger><GlassCollapsibleContent><Inner /></GlassCollapsibleContent></GlassCollapsible></GlassPanel></main>
export const Carousel = () => <main className="p-4"><GlassCarousel aria-label="Steps" slideSize="min(92cqw, 420px)"><GlassCarouselSlides>{[0, 1, 2].map((i) => <GlassCarouselItem key={i}><div className="p-4">{i === 0 ? <Inner /> : <p>Slide {i + 1}</p>}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls><GlassCarouselIndicators /></GlassCarouselControls></GlassCarousel></main>
export const Panels = () => <main className="p-4"><GlassPanel className="h-[560px] w-full"><GlassResizablePanels><GlassResizablePanel defaultSize={50} minSize="240px"><GlassScrollArea aria-label="Left" className="h-full" contentClassName="p-4"><Inner /><Lines /></GlassScrollArea></GlassResizablePanel><GlassResizableHandle label="Resize" /><GlassResizablePanel minSize={30}>Right</GlassResizablePanel></GlassResizablePanels></GlassPanel></main>
export const Rows = () => <main className="p-4"><GlassTable aria-label="Rows"><GlassTableBody>{[0, 1, 2].map((i) => <GlassTableRow key={i}><GlassTableCell>Row {i + 1}</GlassTableCell><GlassTableCell><div className={i === 1 ? 'w-64' : ''}>{i === 1 ? <Inner /> : 'words'}</div></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></main>
