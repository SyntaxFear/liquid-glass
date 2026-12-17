// @ts-nocheck
import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { StarIcon } from '@hugeicons/core-free-icons'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import * as S from '@/components/liquid-glass/glass-sidebar'
import * as N from '@/components/liquid-glass/glass-navbar'
import * as T from '@/components/liquid-glass/glass-toolbar'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as H from '@/components/liquid-glass/glass-sheet'
import * as A from '@/components/liquid-glass/glass-accordion'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
const w = window as any, i = <HugeiconsIcon icon={StarIcon} />
const q = new URLSearchParams(location.search)
const say = (k) => (v) => { (w.said ??= []).push([k, v]) }
const Kan = (p) => { const [c, set] = useState([{ value: 'f', label: 'Book the ferry', description: 'Friday, eight people', column: 'todo' }, { value: 't', label: 'Borrow the tent', column: 'todo' }, { value: 'r', label: 'Draw the route', column: 'todo' }, { value: 'm', label: 'Menu', column: 'doing' }, { value: 'd', label: 'Agree on days', column: 'done' }]); w.cards = c
  return <GlassKanban aria-label="Trip" columns={[{ value: 'todo', label: 'To do' }, { value: 'doing', label: 'Doing', limit: 2 }, { value: 'done', label: 'Done' }]} cards={c} onCardsChange={set} {...p} /> }
const Cal = (p) => { const [e, set] = useState([{ value: 'k', label: 'Kick-off', start: '2026-10-12T10:00', end: '2026-10-12T11:30', tone: 'orange' }, { value: 'r', label: 'Review', start: '2026-10-14T09:00', end: '2026-10-14T11:00' }, { value: 'v', label: 'Site visit', start: '2026-10-16T10:00', end: '2026-10-16T13:00' }]); w.events = e
  return <GlassEventCalendar events={e} onEventsChange={set} onCreate={(s) => ({ value: 'n' + Math.random(), label: 'New event', ...s })} now="2026-10-14T10:24" weekStartsOn={1} hourCycle={24} {...p} /> }
const rows = Array.from({ length: 34 }, (_, n) => ({ id: String(100 + n), customer: ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Mei Chen'][n % 4], total: (n * 137) % 860 }))
const Tab = (p) => <GlassDataTable aria-label="Orders" columns={[{ accessor: 'customer', header: 'Customer', sortable: true }, { accessor: 'id', header: 'Order', sortable: true, hideable: true }, { accessor: 'total', header: 'Total', sortable: true, align: 'end' }]} data={rows} filterable selectable pageSize={7} onSelectedChange={(v) => { w.sel = v }} selectionActions={(s, clear) => <GlassButtonGroupItem aria-label="Remind" onClick={clear}>{i}</GlassButtonGroupItem>} {...p} />
const Side = (p) => <S.GlassSidebarProvider storageKey={null} className="h-80 min-h-0" ><S.GlassSidebar {...p}><S.GlassSidebarContent aria-label="H"><S.GlassSidebarMenu>{['Inbox', 'Routes', 'Crew'].map((n, k) => <S.GlassSidebarMenuItem key={n} collapsible={k === 1}><S.GlassSidebarMenuButton href="#a" current={!k} onClick={(e) => e.preventDefault()}>{i}{n}</S.GlassSidebarMenuButton>{k === 1 && <S.GlassSidebarMenuSub><S.GlassSidebarMenuSubItem><S.GlassSidebarMenuSubButton href="#b">Porto to Bergen</S.GlassSidebarMenuSubButton></S.GlassSidebarMenuSubItem></S.GlassSidebarMenuSub>}</S.GlassSidebarMenuItem>)}</S.GlassSidebarMenu></S.GlassSidebarContent><S.GlassSidebarRail /></S.GlassSidebar><div className="min-w-0 flex-1 p-3"><S.GlassSidebarTrigger /><p className="p-3">The page beside it, with some words.</p></div></S.GlassSidebarProvider>
const Nav = (p) => <div className="h-64 w-full overflow-y-auto rounded-2xl"><N.GlassNavbar skipTo="#x" {...p}><N.GlassNavbarBrand href="#x">{i} Wayfare</N.GlassNavbarBrand><N.GlassNavbarLinks aria-label="W">{['Trips', 'Places', 'Journal'].map((n, k) => <N.GlassNavbarLink key={n} href="#x" current={!k} onClick={(e) => { e.preventDefault(); say('nav')(n) }}>{n}</N.GlassNavbarLink>)}</N.GlassNavbarLinks><N.GlassNavbarActions><N.GlassNavbarAction variant="solid">Book</N.GlassNavbarAction></N.GlassNavbarActions></N.GlassNavbar><div id="x" className="h-[600px] p-5">Page</div></div>
const Bar = (p) => <T.GlassToolbar aria-label="Text" {...p}><T.GlassToolbarGroup label="H"><T.GlassToolbarButton label="Undo" icon={i} onSelect={() => say('tool')('undo')} /><T.GlassToolbarButton label="Redo" icon={i} onSelect={() => say('tool')('redo')} /></T.GlassToolbarGroup><T.GlassToolbarSelect priority={2} label="Style" options={[{ value: 'a', label: 'Title' }, { value: 'b', label: 'Body' }]} defaultValue="b" onValueChange={say('style')} /><T.GlassToolbarGroup label="L" priority={3}><T.GlassToolbarToggle label="Bold" icon={i} onPressedChange={say('bold')} /><T.GlassToolbarToggle label="Italic" icon={i} onPressedChange={say('italic')} /></T.GlassToolbarGroup><T.GlassToolbarMenu label="More of it" icon={i}><T.GlassToolbarButton label="x" icon={i} /></T.GlassToolbarMenu></T.GlassToolbar>
const Res = (p) => <GlassPanel className="h-64 w-full"><GlassResizablePanels {...p}><GlassResizablePanel defaultSize={40} minSize={20} collapsible><div className="p-3">Left words</div></GlassResizablePanel><GlassResizableHandle label="Resize" /><GlassResizablePanel minSize={30}><div className="p-3">Right words</div></GlassResizablePanel></GlassResizablePanels></GlassPanel>
const Rich = (p) => <GlassRichTextEditor aria-label="Plan" defaultValue="<h2>Lisbon</h2><p>We land on <strong>Friday</strong> at six. Ines has the keys.</p><ul><li>Alfama</li></ul>" onValueChange={(v) => { w.html = v }} {...p} />
const Ask = (p) => <GlassPromptInput placeholder="Ask anything" accept="image/*" voice onSend={say('send')} {...p}><GlassPromptModel label="Model" models={[{ value: 'a', label: 'Fast' }, { value: 'b', label: 'Careful' }]} defaultValue="a" /><GlassPromptTool icon={i} onPressedChange={say('tool')}>Search</GlassPromptTool></GlassPromptInput>
const Chat = (p) => { const [m, set] = useState(Array.from({ length: 30 }, (_, n) => 'Message number ' + n)); w.add = () => set((x) => [...x, 'New one ' + x.length]); return <GlassMessageScroller aria-label="Talk" {...p}>{m.map((t, n) => <GlassMessage key={n} from={n % 2 ? 'me' : 'them'}>{t}</GlassMessage>)}</GlassMessageScroller> }
export const THINGS = { kanban: Kan, calendar: Cal, table: Tab, sidebar: Side, navbar: Nav, toolbar: Bar, panels: Res, editor: Rich, prompt: Ask, chat: Chat }
const name = q.get('at')?.split('|')[1], One = THINGS[name]
const P = name === 'chat' && !q.get('at').includes('|bare') ? { className: 'h-72 w-full' } : name === 'calendar' ? { className: 'h-[26rem]' } : name === 'kanban' ? { className: 'h-80' } : {}
const Tabbed = () => { const [v, s] = useState('a'); return <div className="flex w-full flex-col gap-4"><GlassTabs aria-label="Views" size="sm" value={v} onValueChange={s} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><div>{v === 'a' ? <One {...P} /> : 'Second'}</div></div> }
const Kept = () => { const [v, s] = useState('b'); return <div className="flex w-full flex-col gap-4"><GlassTabs aria-label="Views" size="sm" value={v} onValueChange={s} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><div hidden={v !== 'a'}><One {...P} /></div><div hidden={v !== 'b'}>Second</div></div> }
const acc = (variant) => () => { const I = <><A.GlassAccordionItem value="a"><A.GlassAccordionTrigger>Plan</A.GlassAccordionTrigger><A.GlassAccordionContent><One {...P} /></A.GlassAccordionContent></A.GlassAccordionItem><A.GlassAccordionItem value="b"><A.GlassAccordionTrigger>Other</A.GlassAccordionTrigger><A.GlassAccordionContent>Words</A.GlassAccordionContent></A.GlassAccordionItem></>; return <A.GlassAccordion variant={variant} className="w-full">{variant === 'tiles' ? I : <A.GlassAccordionList>{I}</A.GlassAccordionList>}</A.GlassAccordion> }
const sheet = (side) => () => <H.GlassSheet side={side} onOpenChange={(v) => { w.open = v }}><H.GlassSheetTrigger>Open it</H.GlassSheetTrigger><H.GlassSheetContent><H.GlassSheetTitle>Title</H.GlassSheetTitle><H.GlassSheetBody><One {...P} /></H.GlassSheetBody></H.GlassSheetContent></H.GlassSheet>
const dlg = (c) => () => <D.GlassDialog onOpenChange={(v) => { w.open = v }}><D.GlassDialogTrigger>Open it</D.GlassDialogTrigger><D.GlassDialogContent className={c}><D.GlassDialogTitle>Title</D.GlassDialogTitle><One {...P} /><D.GlassDialogFooter><D.GlassDialogClose>Done</D.GlassDialogClose></D.GlassDialogFooter></D.GlassDialogContent></D.GlassDialog>
const PLACES = {
  plain: () => <One {...P} />, dialog: dlg('w-[48rem]'), small: dlg(''), right: sheet('right'), bottom: sheet('bottom'), tabs: Tabbed, kept: Kept, pills: acc('pills'), tiles: acc('tiles'),
  resizable: () => <div className="h-[30rem] w-full"><GlassResizablePanels><GlassResizablePanel defaultSize={30}><p>Left</p></GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel><div className="h-full overflow-auto p-3"><One {...P} /></div></GlassResizablePanel></GlassResizablePanels></div>,
  grid: () => <div className="grid w-full grid-cols-[14rem_1fr] gap-4"><p className="bg-black/5 p-3">Aside</p><One {...P} /></div>,
  grid2: () => <div className="grid w-full gap-4 md:grid-cols-2"><One {...P} /><p className="bg-black/5 p-3">Beside it</p></div>,
  row: () => <div className="flex w-full items-start gap-4"><p className="w-56 shrink-0 bg-black/5 p-3">Aside</p><One {...P} /></div>,
  rowflex: () => <div className="flex w-full items-start gap-4"><p className="w-56 shrink-0 bg-black/5 p-3">Aside</p><div className="min-w-0 flex-1"><One {...P} /></div></div>,
  col: () => <div className="flex h-[32rem] w-full flex-col items-center gap-4"><p>Above</p><One {...P} /></div>,
}
export const Big = () => { const X = PLACES[q.get('at').split('|')[0]]; return <main className="p-5 text-[15px] text-neutral-900 dark:text-white"><style>{`body{background:#ececee} [data-theme=dark] body{background:#141518}`}</style><X /></main> }
