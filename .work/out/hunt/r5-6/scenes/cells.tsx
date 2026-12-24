import { useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Delete02Icon, Flag02Icon, InboxIcon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassTabs, GlassCard, GlassPanel } from '@/components/liquid-glass'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionList } from '@/components/liquid-glass/glass-accordion'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassButton } from '@/components/liquid-glass'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const I = ({ i }: { i: any }) => <HugeiconsIcon icon={i} />
const P = 'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.'
const LONG = 'Kullanıcı deneyimi değerlendirmesi ve raporlama'
function T({ opts, ...r }: any) { const [v, s] = useState(opts[0] ?? null); return <GlassTabs aria-label="t" value={v} onValueChange={s} options={opts.map((o: string) => ({ value: o, label: o }))} {...r} /> }
const words = ['Overview', 'Orders', 'Customers', 'Reports', 'Settings']
const crumb = (n: string[], r = {}) => <GlassBreadcrumb {...r}>{n.map((x, i) => <GlassBreadcrumbItem key={i} href={i < n.length - 1 ? '#' : undefined}>{x}</GlassBreadcrumbItem>)}</GlassBreadcrumb>
const step = (n: string[], r = {}) => <GlassStepper aria-label="s" steps={n.map((v) => ({ value: v, label: v }))} {...r}>{n.map((v) => <GlassStepperPanel key={v} value={v}>{P}</GlassStepperPanel>)}</GlassStepper>
const tool = (r = {}) => <GlassToolbar aria-label="t" {...r}><GlassToolbarGroup label="Mail"><GlassToolbarButton label="Archive" showLabel icon={<I i={ArchiveIcon} />} /><GlassToolbarButton label="Delete" destructive icon={<I i={Delete02Icon} />} /></GlassToolbarGroup><GlassToolbarSelect label="Size" options={[{ value: 'a', label: 'Small' }, { value: 'b', label: 'Paragraph' }]} defaultValue="a" /><GlassToolbarToggleGroup label="Al" defaultValue="l"><GlassToolbarToggle value="l" label="Left" icon={<I i={Flag02Icon} />} /><GlassToolbarToggle value="r" label="Right" icon={<I i={InboxIcon} />} /></GlassToolbarToggleGroup><GlassToolbarMenu label="More" showLabel><GlassMenuItem>One</GlassMenuItem></GlassToolbarMenu></GlassToolbar>
const bar = (n: string[]) => <GlassMenubar aria-label="m">{n.map((w) => <GlassMenubarMenu key={w}><GlassMenubarTrigger>{w}</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem>{w} one</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>)}</GlassMenubar>
const nav = (n: string[]) => <GlassNavigationMenu aria-label="n">{n.map((w, i) => <GlassNavigationMenuItem key={w}>{i % 2 ? <GlassNavigationMenuLink href="#">{w}</GlassNavigationMenuLink> : <><GlassNavigationMenuTrigger>{w}</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-72"><GlassNavigationMenuLink href="#">{w} one</GlassNavigationMenuLink></GlassNavigationMenuContent></>}</GlassNavigationMenuItem>)}</GlassNavigationMenu>
const acc = (n: string[], r = {}) => <GlassAccordion {...r}><GlassAccordionList>{n.map((q) => <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{P}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></GlassAccordion>
const tile = (n: string[], r = {}) => <GlassAccordion variant="tiles" {...r}>{n.map((q) => <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{P}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>
const car = (n: number, r = {}) => <GlassCarousel aria-label="c" slideSize="140px" {...r}><GlassCarouselSlides>{Array.from({ length: n }, (_, i) => <GlassCarouselItem key={i}><div className="grid h-24 place-items-center rounded-2xl bg-teal-700 text-white">{i + 1}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
const pic = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#0f766e"/></svg>')
export const CASES: Record<string, () => ReactNode> = {
  'tabs3': () => <T opts={['Day', 'Week', 'Month']} />, 'tabs5': () => <T opts={words} />, 'tabs1': () => <T opts={['Only']} />, 'tabs0': () => <T opts={[]} />, 'tabslong': () => <T opts={['Genel', LONG]} />, 'tabsV': () => <T orientation="vertical" opts={['Genel', LONG]} />, 'tabsnull': () => <T opts={['Day', 'Week']} value={null} />,
  'tabbar4': () => <GlassTabBar aria-label="b" items={['Home', 'Search', 'Kaydedilenler', 'Profile'].map((v) => ({ value: v, label: v, icon: <I i={UserIcon} /> })) as any} />, 'tabbar1': () => <GlassTabBar aria-label="b" items={[{ value: 'a', label: 'Home', icon: <I i={UserIcon} /> }] as any} />, 'tabbar2': () => <GlassTabBar aria-label="b" items={['A', 'B'].map((v) => ({ value: v, label: v, icon: <I i={UserIcon} /> })) as any} />,
  'crumb5': () => crumb(['Home', 'Projects', 'Website', 'Assets', 'Logo']), 'crumblong': () => crumb(['Home', LONG]), 'crumb1': () => crumb(['Home']), 'crumb0': () => crumb([]), 'crumbg': () => crumb(['Home', 'Projects', 'Website', 'Assets', LONG], { variant: 'glass' }), 'crumbg1': () => crumb(['Home'], { variant: 'glass' }), 'crumbg0': () => crumb([], { variant: 'glass' }),
  'page12': () => <GlassPagination pages={12} />, 'page1': () => <GlassPagination pages={1} />, 'page0': () => <GlassPagination pages={0} />, 'page9999': () => <GlassPagination pages={9999} defaultPage={5000} />, 'page3': () => <GlassPagination pages={3} size="sm" />,
  'step3': () => step(['Address', 'Delivery', 'Payment']), 'step6long': () => step(['Address', LONG, 'Payment', 'Review', 'Extras', 'Done']), 'step1': () => step(['Address']), 'stepV': () => step(['Address', LONG, 'Payment'], { orientation: 'vertical' }), 'step0': () => <GlassStepper aria-label="s" steps={[]} />,
  'tool': () => tool(), 'toolplain': () => tool({ variant: 'plain' }), 'tool1': () => <GlassToolbar aria-label="t"><GlassToolbarButton label="Archive" icon={<I i={ArchiveIcon} />} /></GlassToolbar>, 'tool0': () => <GlassToolbar aria-label="t" />,
  'menubar5': () => bar(['File', 'Edit', 'View', 'Window', 'Help']), 'menubar1': () => bar(['File']), 'menubarlong': () => bar(['Dosya', LONG]),
  'nav4': () => nav(['Products', 'Pricing', 'Resources', 'About']), 'nav1': () => nav(['Products']), 'navlong': () => nav([LONG, 'Hakkında', LONG + ' 2']),
  'navbar': () => <GlassNavbar className="relative"><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarLinks>{words.map((w, i) => <GlassNavbarLink key={w} href="#" current={!i}>{w}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction>Sign in</GlassNavbarAction></GlassNavbarActions></GlassNavbar>,
  'navbarbrand': () => <GlassNavbar className="relative"><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand></GlassNavbar>, 'navbarlong': () => <GlassNavbar className="relative" variant="bar"><GlassNavbarBrand href="#">{LONG} {LONG}</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction>Oturum aç</GlassNavbarAction><GlassNavbarAction variant="solid">Ücretsiz başlayın</GlassNavbarAction></GlassNavbarActions></GlassNavbar>,
  'scrollv': () => <GlassScrollArea aria-label="s" className="h-32" contentClassName="p-3">{Array.from({ length: 12 }, (_, i) => <p key={i}>{i + 1}. {P}</p>)}</GlassScrollArea>, 'scrollmax': () => <GlassScrollArea aria-label="s" className="max-h-32" contentClassName="p-3">{Array.from({ length: 12 }, (_, i) => <p key={i}>{i + 1}. {P}</p>)}</GlassScrollArea>, 'scrollshort': () => <GlassScrollArea aria-label="s" className="max-h-32" contentClassName="p-3">one</GlassScrollArea>, 'scrollh': () => <GlassScrollArea aria-label="s" orientation="horizontal" arrows contentClassName="gap-3">{Array.from({ length: 12 }, (_, i) => <div key={i} className="h-16 w-28 shrink-0 rounded-xl bg-teal-700" />)}</GlassScrollArea>, 'scrollhshort': () => <GlassScrollArea aria-label="s" orientation="horizontal" arrows contentClassName="gap-3"><div className="h-16 w-28 shrink-0 rounded-xl bg-teal-700" /></GlassScrollArea>, 'scrollpre': () => <GlassScrollArea aria-label="s" orientation="both" className="max-h-24"><pre>{Array.from({ length: 9 }, () => P).join('\n')}</pre></GlassScrollArea>,
  'resize': () => <GlassResizablePanels className="h-40"><GlassResizablePanel className="p-3">{P}</GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel className="p-3">two</GlassResizablePanel></GlassResizablePanels>, 'resizeauto': () => <GlassResizablePanels><GlassResizablePanel className="p-3">{P}</GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel className="p-3">two</GlassResizablePanel></GlassResizablePanels>,
  'acc3': () => acc(['When does it open?', LONG + ' nasıl yapılır, kimler katılır?', 'Bus?']), 'acc1': () => acc(['Bus?']), 'accopen': () => acc(['Bus?', 'Train?'], { defaultValue: 'Bus?' }), 'tile3': () => tile(['When does it open?', LONG + ' nasıl yapılır, kimler katılır?', 'Bus?']), 'tile1': () => tile(['Bus?'], { defaultValue: 'Bus?' }), 'acc0': () => acc([]), 'tile0': () => tile([]),
  'coll': () => <GlassCollapsible><GlassCollapsibleTrigger>{LONG}</GlassCollapsibleTrigger><GlassCollapsibleContent>{P}</GlassCollapsibleContent></GlassCollapsible>, 'collopen': () => <GlassCollapsible defaultOpen><GlassCollapsibleTrigger>Costs</GlassCollapsibleTrigger><GlassCollapsibleContent>{P}</GlassCollapsibleContent></GlassCollapsible>, 'more': () => <GlassReadMore>{P} {P} {P} {P}</GlassReadMore>, 'moreshort': () => <GlassReadMore>One line.</GlassReadMore>,
  'card': () => <GlassCard className="p-4">{P}</GlassCard>, 'cardshort': () => <GlassCard className="p-4">Hi</GlassCard>, 'card0': () => <GlassCard />, 'panel': () => <GlassPanel className="p-4">{P}</GlassPanel>, 'panelshort': () => <GlassPanel className="p-4">Hi</GlassPanel>, 'panel0': () => <GlassPanel />,
  'sep': () => <GlassSeparator />, 'sepword': () => <GlassSeparator>or</GlassSeparator>, 'seplong': () => <GlassSeparator>{LONG} {LONG}</GlassSeparator>, 'sepV': () => <GlassSeparator orientation="vertical" />, 'sepg': () => <GlassSeparator variant="glass" />, 'sepgV': () => <GlassSeparator orientation="vertical" variant="glass" />,
  'marq': () => <GlassMarquee>{words.map((w) => <b key={w}>{w}</b>)}</GlassMarquee>, 'marq1': () => <GlassMarquee><b>One</b></GlassMarquee>, 'marq0': () => <GlassMarquee />, 'marqV': () => <GlassMarquee orientation="vertical" className="h-32">{words.map((w) => <b key={w}>{w}</b>)}</GlassMarquee>,
  'car5': () => car(5), 'car1': () => car(1), 'car2': () => car(2), 'car0': () => car(0), 'carplay': () => car(5, { interval: 4000 }), 'carmany': () => car(24), 'carV': () => car(5, { orientation: 'vertical', height: '320px' }),
  'ratio': () => <GlassAspectRatio><img src={pic} alt="" /></GlassAspectRatio>, 'ratiocap': () => <GlassAspectRatio ratio={1} caption={LONG + ' ' + P}><GlassImage src={pic} alt="x" /></GlassAspectRatio>, 'ratiofail': () => <GlassAspectRatio><GlassImage src="data:image/png;base64,xx" alt="A boat" /></GlassAspectRatio>, 'image': () => <GlassImage src={pic} alt="x" />, 'imageh': () => <GlassImage src={pic} alt="x" className="h-20" />, 'imagefail': () => <GlassImage src="data:image/png;base64,xx" alt="A boat" />, 'ratio0': () => <GlassAspectRatio />,
  'toc': () => <GlassTableOfContents from="#txt" hash={false} />, 'tocpill': () => <GlassTableOfContents from="#txt" variant="pill" hash={false} />, 'tocnone': () => <GlassTableOfContents from="#nothing" />, 'tocpillnone': () => <GlassTableOfContents from="#nothing" variant="pill" />,
}
const q = new URLSearchParams(location.search)
const c = q.get('c') ?? 'block', w = q.get('w'), only = q.get('only')?.split(',')
const BOX: Record<string, string> = { block: '', flex: 'flex items-center gap-3', flexcol: 'flex flex-col items-start gap-3', flexcolc: 'flex flex-col gap-3', grid: 'grid grid-cols-2 gap-3', gridauto: 'grid grid-cols-[auto_1fr] gap-3 items-center', center: 'grid place-items-center', between: 'flex justify-between items-center', scroll: 'h-40 overflow-auto', abs: 'relative h-40' }
export default function Cells() {
  const names = Object.keys(CASES).filter((n) => !only || only.includes(n))
  const one = (n: string) => (
    <div key={n} className="mb-8"><small className="block text-[10px] text-blue-500">{n}</small>
      <div data-box={n} className={`${BOX[c]} outline outline-1 outline-red-400/60`} style={w ? { width: +w } : undefined}>
        {(c === 'flex' || c === 'gridauto' || c === 'between') && <span data-side>Side</span>}
        {c === 'abs' ? <div data-put className="absolute start-2 top-2">{CASES[n]()}</div> : CASES[n]()}
        {(c === 'grid' || c === 'flex') && <span data-side>Side</span>}
      </div></div>
  )
  const all = <>{names.map(one)}</>
  const body = q.get('in') === 'dialog' ? <GlassDialog defaultOpen><GlassDialogContent className="max-h-[90dvh]"><GlassDialogTitle>Settings</GlassDialogTitle><GlassScrollArea className="max-h-[70dvh]">{all}</GlassScrollArea></GlassDialogContent></GlassDialog> : all
  return <div className="min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">{body}<article id="txt"><h2>Getting there</h2><h2>{LONG}</h2><h3>Trains</h3></article></div>
}
