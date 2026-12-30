import { useState, type ReactNode } from 'react'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTopLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassFooter, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Progress } from '@/components/liquid-glass/controls/Progress'
const O = ['Tea', 'Milk', 'Bread', 'Eggs'].map((label) => ({ value: label.toLowerCase(), label }))
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><path fill="#2b7a99" d="M0 0h600v400H0z"/></svg>')}`
const never = () => new Promise<never>(() => {})
export const P: Record<string, () => ReactNode> = {
  map: () => <GlassMap aria-label="A map" tiles={() => null} />,
  mapaspect: () => <GlassMap aria-label="A map" tiles={() => null} className="aspect-video" />,
  mapmax: () => <GlassMap aria-label="A map" tiles={() => null} className="max-h-48" />,
  pdf: () => <GlassPdfViewer src="/x.pdf" load={never} aria-label="Paper" />,
  pdfaspect: () => <GlassPdfViewer src="/x.pdf" load={never} aria-label="Paper" className="aspect-[3/4]" />,
  slidesm: () => <GlassSlideToConfirm size="sm" onConfirm={() => {}}>Slide to pay</GlassSlideToConfirm>,
  slide: () => <GlassSlideToConfirm onConfirm={() => {}}>Slide to pay</GlassSlideToConfirm>,
  slidexl: () => <GlassSlideToConfirm size="xl" onConfirm={() => {}}>Slide to pay</GlassSlideToConfirm>,
  bar: () => <GlassTopLoadingBar loading className="sticky top-0" />,
  progressbar: () => <GlassScrollProgress className="sticky top-0" />,
  accordion: () => <GlassAccordion defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>First</GlassAccordionTrigger><GlassAccordionContent>Some words that stand in the open one, about two lines long here.</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Second</GlassAccordionTrigger><GlassAccordionContent>Words</GlassAccordionContent></GlassAccordionItem></GlassAccordion>,
  tiles: () => <GlassAccordion variant="tiles" defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>First</GlassAccordionTrigger><GlassAccordionContent>Some words that stand in the open one, about two lines long here.</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Second</GlassAccordionTrigger><GlassAccordionContent>Words</GlassAccordionContent></GlassAccordionItem></GlassAccordion>,
  alert: () => <GlassAlert tone="orange" title="The 8:40 to Kutaisi is cancelled" dismissible actions={<GlassAlertAction>Move to 9:55</GlassAlertAction>}>Snow on the Rikoti pass. The next train leaves an hour later.</GlassAlert>,
  avatar: () => <GlassAvatar name="Ana Beridze" status="online" />,
  badge: () => <GlassBadge count={5}><GlassButton>Inbox</GlassButton></GlassBadge>,
  banner: () => <GlassBanner dismissible action={<GlassBannerAction>Timetable</GlassBannerAction>}>Night trains are back on the line to Batumi</GlassBanner>,
  breadcrumb: () => <GlassBreadcrumb>{['Trips', 'Georgia', 'Kazbegi', 'Hikes'].map((n) => <GlassBreadcrumbItem key={n} href="#a">{n}</GlassBreadcrumbItem>)}<GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem></GlassBreadcrumb>,
  button: () => <GlassButton>Save changes</GlassButton>,
  group: () => <GlassButtonGroup aria-label="Do"><GlassButtonGroupItem>Copy</GlassButtonGroupItem><GlassButtonGroupItem>Paste</GlassButtonGroupItem></GlassButtonGroup>,
  card: () => <GlassCard className="p-5"><p>A card with some words in it, about two lines of them.</p></GlassCard>,
  panel: () => <GlassPanel className="p-5"><p>A panel with some words in it, about two lines of them.</p></GlassPanel>,
  checkbox: () => <Checkbox checked label="Send me letters" description="Once a month at most" />,
  switch: () => <Switch checked label="Send me letters" description="Once a month at most" />,
  radio: () => <RadioGroup options={O as any} value="tea" label="Food" />,
  slider: () => <RangeSlider value={30} label="Volume" />,
  progress: () => <Progress value={40} label="Upload" />,
  chip: () => <GlassChip>Breakfast</GlassChip>,
  chips: () => <GlassChipGroup aria-label="Stay">{O.map((o) => <GlassChip key={o.value} defaultPressed>{o.label}</GlassChip>)}</GlassChipGroup>,
  compare: () => <GlassCompareSlider before={<img src={pic} alt="Noon" />} after={<img src={pic} alt="Evening" />} className="aspect-[3/2]" />,
  input: () => <GlassInput aria-label="Name" placeholder="Your name" />,
  textarea: () => <GlassTextarea aria-label="Note" placeholder="A note" />,
  lightbox: () => <GlassLightbox><GlassLightboxImage alt="Noon" src={pic} className="aspect-square" /></GlassLightbox>,
  navbar: () => <GlassNavbar><GlassNavbarBrand href="#w">Wayfare</GlassNavbarBrand><GlassNavbarLinks aria-label="Main">{['Trips', 'Places'].map((n) => <GlassNavbarLink key={n} href="#a">{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid">Book</GlassNavbarAction></GlassNavbarActions></GlassNavbar>,
  select: () => <GlassSelect label="Food" options={O} defaultValue="tea" />,
  skeleton: () => <GlassSkeleton className="h-24" />,
  skeletonline: () => <GlassSkeleton />,
  stepper: () => <GlassStepper aria-label="Checkout" steps={['Address', 'Delivery', 'Payment'].map((n) => ({ value: n, label: n }))} defaultValue="Delivery" />,
  table: () => <GlassTable aria-label="Bookings"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{[1, 2, 3].map((i) => <GlassTableRow key={i}><GlassTableCell>Ana Beridze</GlassTableCell><GlassTableCell numeric>{i * 100}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>,
  tabs: () => <GlassTabs aria-label="Range" defaultValue="tea" options={O} />,
  footer: () => <GlassFooter><GlassFooterLinks><GlassFooterGroup title="Company"><GlassFooterLink href="#a">Jobs</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Trips"><GlassFooterLink href="#a">Oaxaca</GlassFooterLink></GlassFooterGroup></GlassFooterLinks></GlassFooter>,
}
const Lines = ({ n = 20 }) => <>{Array.from({ length: n }, (_, i) => <p key={i}>A line of the page, number {i}</p>)}</>
const LONG = 'A long text that stands beside the part and says rather much about it, so that the two have to share the width there is between them, as they do on many pages.'
export const L: Record<string, (c: ReactNode) => ReactNode> = {
  plain: (c) => <div className="w-80"><div data-at="" className="contents">{c}</div></div>,
  column: (c) => <div className="flex h-96 w-80 flex-col gap-4 overflow-y-auto"><div data-at="" className="contents">{c}</div><Lines /></div>,
  beside: (c) => <div className="flex w-[358px] items-start gap-4"><div data-at="" className="contents">{c}</div><p data-text="">{LONG}</p></div>,
  between: (c) => <div className="flex w-[358px] items-center justify-between gap-4"><p data-text="">Your trip</p><div data-at="" className="contents">{c}</div></div>,
  cols: (c) => <div className="grid w-[358px] grid-cols-2 gap-4"><div data-at="" className="contents">{c}</div><p data-text="">Beside it</p></div>,
  auto: (c) => <div className="grid w-[358px] grid-cols-[1fr_auto] gap-4"><p data-text="">Your trip to the sea</p><div data-at="" className="contents">{c}</div></div>,
  cell: (c) => <table className="w-[358px]"><tbody><tr><td data-text="">Your trip</td><td><div data-at="" className="contents">{c}</div></td></tr></tbody></table>,
  columns: (c) => <div className="w-[358px] columns-2 gap-4"><p>One</p><div data-at="" className="contents">{c}</div><Lines n={4} /></div>,
  caps: (c) => <div className="w-80 text-center text-xs leading-none font-bold whitespace-nowrap uppercase"><div data-at="" className="contents">{c}</div></div>,
}
const w = (typeof window === 'undefined' ? {} : window) as any
export const Rig = () => { const [[k, l], set] = useState(['', '']); const [off, hide] = useState(false); w.show = (a: string, b: string, h = false) => { hide(h); set([a, b]) }; w.hide = hide; w.parts = Object.keys(P); w.lays = Object.keys(L)
  return <main className="p-4">{k && <div key={k + l} style={{ display: off ? 'none' : undefined }}>{L[l](P[k]())}</div>}</main> }
export const Server = () => <main className="flex w-[358px] flex-col gap-4 p-4">{Object.entries(P).filter(([k]) => !/bar$|pdf|map/.test(k)).map(([k, f]) => <div key={k} data-k={k}>{f()}</div>)}</main>
