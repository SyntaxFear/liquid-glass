import { useState } from 'react'
import * as Di from '@/components/liquid-glass/glass-dialog'
import * as Sh from '@/components/liquid-glass/glass-sheet'
import * as Pop from '@/components/liquid-glass/glass-popover'
import * as Hc from '@/components/liquid-glass/glass-hover-card'
import * as Tt from '@/components/liquid-glass/glass-tooltip'
import * as Dd from '@/components/liquid-glass/glass-dropdown-menu'
import * as Me from '@/components/liquid-glass/glass-menu'
import * as Nav from '@/components/liquid-glass/glass-navigation-menu'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import * as Cc from '@/components/liquid-glass/glass-choice-card'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleTrigger, GlassCollapsibleContent } from '@/components/liquid-glass/glass-collapsible'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassCommand, GlassCommandDialog } from '@/components/liquid-glass/glass-command'
const w: any = typeof window === 'undefined' ? {} : window
const say = (k: string, v: any) => (w.log ??= []).push(k + ':' + JSON.stringify(v))
const cls = () => new URLSearchParams(location.search).get('c') ?? ''
const text = <p>{'words '.repeat(60)}</p>
const three = ['One', 'Two', 'Three']
const pane = (kind: string) => () => { const c = cls(); return ({
  dialog: <Di.GlassDialog defaultOpen><Di.GlassDialogContent data-p className={c}><Di.GlassDialogTitle>Title</Di.GlassDialogTitle><Di.GlassDialogDescription>{'words '.repeat(60)}</Di.GlassDialogDescription><Di.GlassDialogFooter><Di.GlassDialogClose>Done</Di.GlassDialogClose></Di.GlassDialogFooter></Di.GlassDialogContent></Di.GlassDialog>,
  alert: <Di.GlassDialog alert defaultOpen><Di.GlassDialogContent data-p className={c}><Di.GlassDialogTitle>Title</Di.GlassDialogTitle><Di.GlassDialogClose>Done</Di.GlassDialogClose></Di.GlassDialogContent></Di.GlassDialog>,
  inline: <div className="relative h-80 w-full"><Di.GlassDialog defaultOpen modal={false}><Di.GlassDialogContent inline data-p className={c}><Di.GlassDialogTitle>Title</Di.GlassDialogTitle></Di.GlassDialogContent></Di.GlassDialog></div>,
  bottom: <Sh.GlassSheet defaultOpen><Sh.GlassSheetContent data-p className={c}><Sh.GlassSheetTitle>Title</Sh.GlassSheetTitle><Sh.GlassSheetBody>{text}</Sh.GlassSheetBody></Sh.GlassSheetContent></Sh.GlassSheet>,
  top: <Sh.GlassSheet side="top" defaultOpen><Sh.GlassSheetContent data-p className={c}><Sh.GlassSheetTitle>Title</Sh.GlassSheetTitle><Sh.GlassSheetBody>{text}</Sh.GlassSheetBody></Sh.GlassSheetContent></Sh.GlassSheet>,
  end: <Sh.GlassSheet side="end" defaultOpen><Sh.GlassSheetContent data-p className={c}><Sh.GlassSheetTitle>Title</Sh.GlassSheetTitle><Sh.GlassSheetBody>{text}</Sh.GlassSheetBody></Sh.GlassSheetContent></Sh.GlassSheet>,
  left: <Sh.GlassSheet side="left" defaultOpen><Sh.GlassSheetContent data-p className={c}><Sh.GlassSheetTitle>Title</Sh.GlassSheetTitle></Sh.GlassSheetContent></Sh.GlassSheet>,
  command: <GlassCommandDialog defaultOpen className={c} items={three.map((label) => ({ value: label, label }))} />,
  commandin: <GlassCommand className={c} items={three.map((label) => ({ value: label, label }))} />,
  popover: <Pop.GlassPopover defaultOpen><Pop.GlassPopoverTrigger>T</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent data-p className={c}><Pop.GlassPopoverTitle>Title</Pop.GlassPopoverTitle>{text}<Pop.GlassPopoverClose variant="solid">Done</Pop.GlassPopoverClose></Pop.GlassPopoverContent></Pop.GlassPopover>,
  popedge: <Pop.GlassPopover defaultOpen><Pop.GlassPopoverTrigger>T</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent over="edge" data-p className={c}>{text}</Pop.GlassPopoverContent></Pop.GlassPopover>,
  popoff: <Pop.GlassPopover defaultOpen><Pop.GlassPopoverTrigger>T</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent sideOffset={8} data-p className={c}>{text}</Pop.GlassPopoverContent></Pop.GlassPopover>,
  hover: <Hc.GlassHoverCard defaultOpen><Hc.GlassHoverCardTrigger href="#x">link</Hc.GlassHoverCardTrigger><Hc.GlassHoverCardContent data-p className={c}>{text}</Hc.GlassHoverCardContent></Hc.GlassHoverCard>,
  tip: <Tt.GlassTooltip defaultOpen><Tt.GlassTooltipTrigger>B</Tt.GlassTooltipTrigger><Tt.GlassTooltipContent data-p className={c}>{'words '.repeat(30)}</Tt.GlassTooltipContent></Tt.GlassTooltip>,
  dropdown: <Dd.GlassDropdownMenu defaultOpen><Dd.GlassDropdownMenuTrigger>D</Dd.GlassDropdownMenuTrigger><Dd.GlassDropdownMenuContent data-p className={c}>{three.map((x) => <Dd.GlassDropdownMenuItem key={x}>{x}</Dd.GlassDropdownMenuItem>)}</Dd.GlassDropdownMenuContent></Dd.GlassDropdownMenu>,
  menu: <Me.GlassMenu defaultOpen><Me.GlassMenuTrigger>M</Me.GlassMenuTrigger><Me.GlassMenuContent data-p className={c}>{three.map((x) => <Me.GlassMenuItem key={x}>{x}</Me.GlassMenuItem>)}</Me.GlassMenuContent></Me.GlassMenu>,
  tour: <><GlassButton id="here">Here</GlassButton><GlassTour defaultOpen className={c} steps={[{ target: '#here', title: 'Here', content: 'Some words about it' }, { title: 'b', content: 'c' }]} /></>,
  navpanel: <Nav.GlassNavigationMenu defaultValue="a"><Nav.GlassNavigationMenuItem value="a"><Nav.GlassNavigationMenuTrigger>A</Nav.GlassNavigationMenuTrigger><Nav.GlassNavigationMenuContent data-p className={c}><Nav.GlassNavigationMenuLink href="#a" description="d">x</Nav.GlassNavigationMenuLink></Nav.GlassNavigationMenuContent></Nav.GlassNavigationMenuItem></Nav.GlassNavigationMenu>,
  window: <GlassFloatingWindow title="W" defaultOpen className={c}>INNER</GlassFloatingWindow>,
  quest: <GlassQuestionnaire className={c} questions={[{ id: 'q', type: 'single', title: 'Q1', options: [{ value: 'a', label: 'A' }] }] as any} />,
  toast: <Toasts c={c} />,
} as any)[kind] }
const Toasts = ({ c }: any) => { const [toast] = useState(() => createToaster()); w.toast = toast; return <GlassToaster toaster={toast} title="N" className={c} /> }
const kinds = ['dialog', 'alert', 'inline', 'bottom', 'top', 'end', 'left', 'command', 'commandin', 'popover', 'popedge', 'popoff', 'hover', 'tip', 'dropdown', 'menu', 'tour', 'navpanel', 'window', 'quest', 'toast']
const car = (c: string, o?: any) => <GlassCarousel aria-label="c" data-p={c} className={c} {...o}><GlassCarouselSlides>{Array.from({ length: 4 }, (_, i) => <GlassCarouselItem key={i}><div className="h-40 rounded-xl bg-blue-500">{i}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
const nav = (c: string) => <Nav.GlassNavigationMenu data-p={c} className={c}>{['Travel', 'Learn', 'Help', 'About us'].map((x) => <Nav.GlassNavigationMenuItem key={x}><Nav.GlassNavigationMenuLink href="#x">{x}</Nav.GlassNavigationMenuLink></Nav.GlassNavigationMenuItem>)}</Nav.GlassNavigationMenu>
const tabs = (c: string) => <GlassTabBar data-p={c} className={c} aria-label="t" items={three.map((x) => ({ value: x, label: x, icon: <svg /> })) as any} />
const poster = (a: number, b: number) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${a}" height="${b}"><path fill="#fafafa" d="M0 0h${a}v${b}H0z"/></svg>`)
const navs = ['', 'max-w-full', 'max-w-md', 'max-w-60', 'sm:w-60', 'sm:w-[500px]', 'w-60', 'w-full', 'flex-1', 'grow', 'basis-96', 'mx-auto']
const outside = { block: '', column: 'flex flex-col', center: 'flex flex-col items-center', row: 'flex', grid: 'grid', cols: 'grid grid-cols-2', auto: 'inline-grid', abs: 'relative h-14 *:absolute *:left-1/2 *:-translate-x-1/2' } as Record<string, string>
export default {
  ...Object.fromEntries(kinds.map((k) => ['p-' + k, pane(k)])),
  ...Object.fromEntries(Object.entries(outside).map(([k, v]) => ['nav-' + k, () => <div className="grid w-full gap-3">{navs.map((c) => <div key={c} className={v}>{nav(c)}</div>)}</div>])),
  tabbars: () => <div className="grid w-full gap-3">{['', 'sm:w-60', 'w-60', 'w-full', 'max-w-40'].map((c) => <div key={c} data-w={c}>{tabs(c)}</div>)}</div>,
  widths: () => <div className="grid w-full gap-4">{['', 'w-60', 'w-[300px]', 'max-w-60', 'sm:w-60'].map((c) => <div key={c} data-row={c}>{car(c)}{car(c, { orientation: 'vertical', height: '200px' })}<GlassCollapsible><GlassCollapsibleTrigger data-p={c} className={c}>Tr</GlassCollapsibleTrigger><GlassCollapsibleContent>x</GlassCollapsibleContent></GlassCollapsible></div>)}</div>,
  auto: () => <GlassVideoPlayer className="w-[480px]!" label="v" src="v.mp4" poster={poster(80, 80)} autoPlay muted loop />,
  noauto: () => <GlassVideoPlayer className="w-[480px]!" label="v" src="v.mp4" poster={poster(160, 90)} preload="auto" />,
  square: () => <GlassVideoPlayer className="w-[480px]!" label="v" src="v.mp4" poster={poster(80, 80)} preload="auto" />,
  badposter: () => <GlassVideoPlayer className="w-[480px]!" label="v" src="v.mp4" poster="nope.png" preload="auto" />,
  toastpop: () => { const [toast] = useState(() => createToaster()); return <><Pop.GlassPopover onOpenChange={(o) => say('pop', o)}><Pop.GlassPopoverTrigger data-t="">T</Pop.GlassPopoverTrigger><Pop.GlassPopoverContent><button onClick={() => toast('Booked', { description: <>Code <GlassCopyButton variant="text" value="NX-4821" /></>, duration: 60000 } as any)}>notify</button><GlassInput aria-label="n" /></Pop.GlassPopoverContent></Pop.GlassPopover><GlassToaster toaster={toast} title="N" /></> },
  cquest: () => <GlassQuestionnaire onComplete={(a: any) => say('done', a)} questions={[{ id: 'q', type: 'single', title: 'Q1', description: <>See <GlassCopyButton variant="text" value="DOC-1" /></>, options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }], optional: true }, { id: 'r', type: 'text', title: 'Q2' }] as any} />,
  cchoice: () => <Cc.GlassChoiceCardGroup aria-label="g" onValueChange={(v: any) => say('v', v)}>{['a', 'b'].map((v) => <Cc.GlassChoiceCard key={v} value={v} title={'Plan ' + v}><span>Code <GlassCopyButton variant="text" value={'CODE-' + v} /></span></Cc.GlassChoiceCard>)}</Cc.GlassChoiceCardGroup>,
} as Record<string, any>
