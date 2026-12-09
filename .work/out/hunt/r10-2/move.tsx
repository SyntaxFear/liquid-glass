import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, MotionConfig, LazyMotion, domAnimation, LayoutGroup } from 'motion/react'
import * as m from 'motion/react-m'
import { ThemeProvider, useTheme } from 'next-themes'
import { createHashHistory, createRootRoute, createRoute, createRouter, Link, Outlet, RouterProvider, createLink } from '@tanstack/react-router'
import { DndContext, DragOverlay, PointerSensor, closestCorners, useDroppable, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { DragDropProvider } from '@dnd-kit/react'
import { useSortable as useNew } from '@dnd-kit/react/sortable'
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd'
import { Virtuoso, TableVirtuoso } from 'react-virtuoso'
import useEmbla from 'embla-carousel-react'
import Frame, { FrameContextConsumer } from 'react-frame-component'
import root from 'react-shadow'
import { IntlProvider, FormattedMessage } from 'react-intl'
import useSWR, { useSWRConfig } from 'swr'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'
const W: any = window
const o = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]
const Ground = ({ children, className = '' }: any) => <div className={`relative isolate min-h-screen bg-[#cfe6f5] p-6 text-neutral-900 dark:bg-[#12324a] dark:text-white ${className}`}><span aria-hidden className="absolute top-10 left-40 -z-10 size-72 rounded-full bg-[#3f8f7a]" /><span aria-hidden className="absolute top-60 left-[30rem] -z-10 size-40 bg-[#ffb03a]" />{children}</div>
const Set = ({ id = '' }: any) => { const [v, set] = useState<any>({}); W['v' + id] = v; const on = (k: string) => (x: any) => set((s: any) => ({ ...s, [k]: x })); return (
  <div className="flex flex-wrap items-start gap-3">
    <GlassButton onClick={() => on('btn')(1)}>Press</GlassButton>
    <GlassSelect label="Kind" options={o} onValueChange={on('sel')} />
    <GlassDatePicker aria-label="Day" onValueChange={on('day')} defaultValue="2026-10-16" />
    <GlassCombobox aria-label="Combo" options={o} onValueChange={on('combo')} />
    <GlassInput aria-label="Name" onValueChange={on('name')} />
    <GlassTabs aria-label="Tabs" options={o} onValueChange={on('tab')} />
    <Switch label="Sw" onChange={on('sw')} /><Checkbox label="Ck" checked={false} onChange={on('ck')} /><div className="w-48"><RangeSlider label="Vol" value={40} onChange={on('vol')} /></div>
    <GlassMenu><GlassMenuTrigger>menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => on('menu')(1)}>Do it</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassPopover><GlassPopoverTrigger>pop</GlassPopoverTrigger><GlassPopoverContent aria-label="P"><GlassButton onClick={() => on('pop')(1)}>In pop</GlassButton></GlassPopoverContent></GlassPopover>
    <GlassTooltip><GlassTooltipTrigger>tip</GlassTooltipTrigger><GlassTooltipContent>Hint</GlassTooltipContent></GlassTooltip>
    <GlassDialog><GlassDialogTrigger>dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Hi</GlassDialogTitle><GlassDialogFooter><GlassDialogClose onClick={() => on('dlg')(1)}>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>) }

/** next-themes: attribute="class", the switch in a menu, a dialog with fields open. */
function Turn() { const { setTheme, resolvedTheme } = useTheme(); W.turn = setTheme; return <><Set /><GlassCard className="mt-4 w-80 p-4"><Progress value={40} label="P" />Card</GlassCard><GlassDropdownMenu><GlassDropdownMenuTrigger>Theme</GlassDropdownMenuTrigger><GlassDropdownMenuContent>{['light', 'dark', 'system'].map((t) => <GlassDropdownMenuItem key={t} onSelect={() => setTheme(t)}>{t}</GlassDropdownMenuItem>)}</GlassDropdownMenuContent></GlassDropdownMenu><p>{resolvedTheme}</p><GlassDialog><GlassDialogTrigger>settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><Switch label="Dark" checked={resolvedTheme === 'dark'} onChange={(d) => setTheme(d ? 'dark' : 'light')} /><GlassInput aria-label="n" /><RangeSlider label="r" value={30} /></GlassDialogContent></GlassDialog></> }
export function Next() { useState(() => { delete document.documentElement.dataset.theme }); return <ThemeProvider attribute="data-theme" defaultTheme="light" disableTransitionOnChange={new URLSearchParams(location.search).get('at') === 'cut'}><Ground><Turn /></Ground></ThemeProvider> }

/** TanStack Router with defaultViewTransition, Link asChild, createLink(GlassButton) as its docs have it for a component library. */
const LinkButton = createLink(((p: any) => <GlassButton asChild><a {...p} /></GlassButton>) as any)
const rootRoute = createRootRoute({ component: () => <Ground><GlassNavbar><GlassNavbarBrand asChild><Link to="/">Home</Link></GlassNavbarBrand><GlassNavbarLinks>{['/', '/a', '/b'].map((h) => <GlassNavbarLink key={h} asChild><Link to={h}>{'to ' + (h.slice(1) || 'start')}</Link></GlassNavbarLink>)}</GlassNavbarLinks></GlassNavbar><Outlet /><GlassToaster /></Ground> })
const start = createRoute({ getParentRoute: () => rootRoute, path: '/', component: () => <div className="p-4"><LinkButton {...({ to: '/a' } as any)}>Go to a</LinkButton><GlassItemGroup aria-label="Things">{['a', 'b'].map((x) => <GlassItem key={x} asChild title={`Thing ${x}`}><Link to={'/' + x as any} /></GlassItem>)}</GlassItemGroup><GlassDialog><GlassDialogTrigger>ask</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Leave</GlassDialogTitle><GlassDialogDescription>d</GlassDialogDescription><GlassButton asChild><Link to="/b">Over to b</Link></GlassButton></GlassDialogContent></GlassDialog><GlassMenu><GlassMenuTrigger>go</GlassMenuTrigger><GlassMenuContent><GlassMenuItem asChild><Link to="/a">Menu a</Link></GlassMenuItem></GlassMenuContent></GlassMenu></div> })
const a = createRoute({ getParentRoute: () => rootRoute, path: '/a', component: () => <div className="p-4"><h1>Page a</h1><Set /></div> })
const b = createRoute({ getParentRoute: () => rootRoute, path: '/b', component: () => <div className="p-4"><h1>Page b</h1><GlassCard className="p-4">B <GlassButton onClick={() => { W.b = (W.b ?? 0) + 1 }}>Press b</GlassButton></GlassCard></div> })
let router: any
export function Tsr() { router ??= createRouter({ routeTree: rootRoute.addChildren([start, a, b]), history: createHashHistory(), defaultViewTransition: true, defaultPreload: 'intent' }); return <RouterProvider router={router} /> }

/** Motion: a page that comes in by x and blur, LazyMotion's m, a card that opens by layoutId, a drawer dragged. */
export function Pages() {
  const [n, setN] = useState(0), [open, setOpen] = useState<string | null>(null)
  return <Ground><MotionConfig transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}><LazyMotion features={domAnimation}><GlassButton onClick={() => setN((x) => x + 1)}>Next page</GlassButton>
    <AnimatePresence mode="wait"><m.main key={n} initial={{ opacity: 0, x: 60, filter: 'blur(8px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, x: -60, filter: 'blur(8px)' }} className="mt-4"><h2>Page {n}</h2><Set /></m.main></AnimatePresence></LazyMotion>
    <LayoutGroup><div className="mt-4 flex gap-4">{['p', 'q'].map((x) => <motion.div key={x} layoutId={'c' + x} className="w-40"><GlassCard className="p-4"><button data-open={x} onClick={() => setOpen(x)}>Card {x}</button></GlassCard></motion.div>)}</div>
      <AnimatePresence>{open && <motion.div key="big" layoutId={'c' + open} className="fixed top-24 left-1/2 z-40 w-96"><GlassCard className="p-6">Big {open}<GlassSelect label="In it" options={o} onValueChange={(v) => { W.big = v }} /><GlassButton onClick={() => setOpen(null)}>Shut</GlassButton></GlassCard></motion.div>}</AnimatePresence></LayoutGroup>
    <motion.div drag dragMomentum={false} data-drag="" className="mt-4 w-72"><GlassPanel className="p-4">Drag me<GlassSelect label="Dragged" options={o} onValueChange={(v) => { W.drag = v }} /></GlassPanel></motion.div></MotionConfig></Ground>
}

/** dnd-kit's own multi-container recipe with a DragOverlay of a kit card. */
function OCard({ id, over }: { id: string; over?: boolean }) { return <GlassCard className={`flex items-center justify-between p-3 ${over ? 'rotate-2 shadow-xl' : ''}`}>{id}<GlassButton size="sm" onClick={() => { W.pressed = id }}>Do</GlassButton></GlassCard> }
function SCard({ id }: { id: string }) { const s = useSortable({ id }); return <div ref={s.setNodeRef} data-id={id} style={{ transform: CSS.Translate.toString(s.transform), transition: s.transition, opacity: s.isDragging ? 0.3 : 1 }} {...s.attributes} {...s.listeners}><OCard id={id} /></div> }
function Col({ id, items }: { id: string; items: string[] }) { const { setNodeRef } = useDroppable({ id }); return <SortableContext id={id} items={items} strategy={verticalListSortingStrategy}><GlassPanel className="w-72 p-3"><h3>{id}</h3><div ref={setNodeRef} className="flex min-h-40 flex-col gap-2">{items.map((x) => <SCard key={x} id={x} />)}</div></GlassPanel></SortableContext> }
export function Board() {
  const [cols, setCols] = useState<Record<string, string[]>>({ todo: ['One', 'Two', 'Three'], done: ['Four'] }), [act, setAct] = useState<string | null>(null); W.cols = cols
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } })); const of = (id: any) => (id in cols ? id : Object.keys(cols).find((k) => cols[k].includes(id)))!
  return <Ground><DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={(e) => setAct(String(e.active.id))} onDragOver={({ active, over }) => { if (!over) return; const f = of(active.id), t = of(over.id); if (f !== t) setCols((c) => ({ ...c, [f]: c[f].filter((x) => x !== active.id), [t]: [...c[t].filter((x) => x !== active.id), String(active.id)] })) }} onDragEnd={({ active, over }) => { setAct(null); if (!over) return; const t = of(over.id); setCols((c) => { const i = c[t].indexOf(String(active.id)), j = c[t].indexOf(String(over.id)); return i >= 0 && j >= 0 ? { ...c, [t]: arrayMove(c[t], i, j) } : c }) }}>
    <div className="flex gap-6">{Object.entries(cols).map(([k, v]) => <Col key={k} id={k} items={v} />)}</div><DragOverlay {...(new URLSearchParams(location.search).get("at") === "skip" ? { "data-glass-skip": "" } : {}) as any}>{act && (new URLSearchParams(location.search).get("at") === "skip" ? <div data-glass-skip=""><OCard id={act} over /></div> : <OCard id={act} over />)}</DragOverlay></DndContext></Ground>
}
function NCard({ id, i }: { id: string; i: number }) { const { ref } = useNew({ id, index: i }); return <div ref={ref} data-id={id}><OCard id={id} /></div> }
export function Newer() { const [l] = useState(['One', 'Two', 'Three']); return <Ground><DragDropProvider onDragEnd={(e: any) => { W.ended = [e.operation.source?.id, e.operation.source?.sortable?.index] }}><div className="flex w-72 flex-col gap-2">{l.map((x, i) => <NCard key={x} id={x} i={i} />)}</div></DragDropProvider></Ground> }
export function Pangea() { const [l, set] = useState(['One', 'Two', 'Three', 'Four']); W.l = l; return <Ground><DragDropContext onDragEnd={(r) => { if (r.destination) set((x) => arrayMove(x, r.source.index, r.destination!.index)) }}><Droppable droppableId="d">{(d) => <GlassPanel ref={d.innerRef} {...d.droppableProps} className="flex w-72 flex-col p-3">{l.map((x, i) => <Draggable key={x} draggableId={x} index={i}>{(g) => <GlassCard ref={g.innerRef} {...g.draggableProps} {...g.dragHandleProps} data-id={x} className="mb-2 p-3">{x}</GlassCard>}</Draggable>)}{d.placeholder}</GlassPanel>}</Droppable></DragDropContext></Ground> }

/** Virtuoso: a chat with kit messages, a list with kit items and a menu in each row. */
export function Virt() {
  const [s, set] = useState<Record<number, boolean>>({}); W.vs = s
  return <Ground><div className="flex gap-4"><Virtuoso style={{ height: 420, width: 380 }} totalCount={2000} itemContent={(i) => <div className="pb-2"><GlassItem title={`Row ${i}`} description={i % 3 ? undefined : 'Longer words under it, which may wrap onto a second line in here'} actions={<Switch label="" checked={!!s[i]} onChange={(v) => set((x) => ({ ...x, [i]: v }))} />} /></div>} /><Virtuoso style={{ height: 420, width: 380 }} followOutput="smooth" initialTopMostItemIndex={499} totalCount={500} itemContent={(i) => <div className="pb-1"><GlassMessage from={i % 3 ? 'them' : 'me'}>{`Message ${i} ` + 'word '.repeat((i * 7) % 30)}</GlassMessage></div>} /></div></Ground>
}
/** Embla round kit cards with controls in them. */
export function Embla() { const [ref] = useEmbla({ loop: false }); return <Ground><div ref={ref} className="w-96 overflow-hidden" data-embla=""><div className="flex gap-4">{[1, 2, 3].map((n) => <div key={n} className="w-80 shrink-0"><GlassCard className="flex flex-col gap-3 p-4">Slide {n}<RangeSlider label={'V' + n} value={40} onChange={(v) => { W['e' + n] = v }} /><GlassButton onClick={() => { W.ep = n }}>Press {n}</GlassButton><Switch label={'S' + n} onChange={(v) => { W.es = v }} /></GlassCard></div>)}</div></div></Ground> }

/** Shadow root (a widget, an extension) and an iframe, the page's styles copied in; another window's body by createPortal. */
const css = () => [...document.styleSheets].map((s) => { try { return [...s.cssRules].map((r) => r.cssText).join('\n') } catch { return '' } }).join('\n')
export function Shadow() { return <root.div><style>{css()}</style><div data-in=""><Ground><Set /></Ground></div></root.div> }
export function InFrame() { return <Frame style={{ width: 900, height: 640, border: 0 }} head={<style>{css()}</style>}><Ground><Set /></Ground></Frame> }

/** react-intl's elements where a string would stand. */
const T = ({ id, d }: any) => <FormattedMessage id={id} defaultMessage={d} />
export function Intl_() { const el = o.map((x) => ({ value: x.value, label: <T id={x.value} d={x.label} /> })) as any; return <IntlProvider locale="de" messages={{ a: 'Erste', b: 'Zweite', c: 'Dritte', go: 'Los' }}><Ground><div className="flex flex-col items-start gap-3"><GlassTabs aria-label="t" options={el} /><GlassSelect label={<T id="go" d="Go" /> as any} options={el} defaultValue="b" onValueChange={(v) => { W.i = v }} /><GlassButton><T id="go" d="Go" /></GlassButton><Switch label={<T id="go" d="Go" /> as any} /><Checkbox label={<T id="a" d="Go" /> as any} checked={false} /><GlassButtonGroup aria-label="g"><GlassButtonGroupItem><T id="a" d="x" /></GlassButtonGroupItem><GlassButtonGroupItem><T id="b" d="x" /></GlassButtonGroupItem></GlassButtonGroup><GlassMenu><GlassMenuTrigger><T id="go" d="Go" /></GlassMenuTrigger><GlassMenuContent>{el.map((x: any) => <GlassMenuItem key={x.value} onSelect={() => { W.im = x.value }}>{x.label}</GlassMenuItem>)}</GlassMenuContent></GlassMenu><GlassBadge><T id="a" d="x" /></GlassBadge></div></Ground></IntlProvider> }
export { Intl_ as Intl }

/** SWR: focus and interval ask again; an optimistic mutate. */
let db = { name: 'Mina', role: 'b', on: true, vol: 40 }
export function Swr() { const { data, mutate } = useSWR('me', async () => { await new Promise((r) => setTimeout(r, 60)); return { ...db } }, { refreshInterval: 400 }); W.db = db; if (!data) return <p>wait</p>; const put = (k: string) => (v: any) => { mutate(async () => { await new Promise((r) => setTimeout(r, 500)); db = { ...db, [k]: v }; return db }, { optimisticData: { ...data, [k]: v }, rollbackOnError: true, revalidate: true }) }; return <Ground><div className="flex flex-col items-start gap-3"><GlassInput aria-label="Name" value={data.name} onValueChange={put('name')} /><GlassSelect label="Role" options={o} value={data.role} onValueChange={put('role')} /><Switch label="On" checked={data.on} onChange={put('on')} /><div className="w-60"><RangeSlider label="Vol" value={data.vol} onChange={put('vol')} /></div></div></Ground> }
