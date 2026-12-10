// @ts-nocheck
import * as React from 'react'
import * as M from '@/components/liquid-glass/glass-menu'
import * as DM from '@/components/liquid-glass/glass-dropdown-menu'
import * as CM from '@/components/liquid-glass/glass-context-menu'
import * as P from '@/components/liquid-glass/glass-popover'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as N from '@/components/liquid-glass/glass-navbar'
import * as H from '@/components/liquid-glass/glass-hover-card'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import * as S from '@/components/liquid-glass/glass-sheet'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const { useState, forwardRef } = React
const say = (k) => window.log.push(k)
const Dots = () => <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></svg>
// shadcn's button, as one copies it; a router's Link, as react-router writes it.
const Button = forwardRef(({ className = '', ...p }, ref) => <button ref={ref} className={'inline-flex size-9 items-center justify-center rounded-md border hover:bg-neutral-100 [&_svg]:size-4 ' + className} {...p} />)
const Link = forwardRef(({ to, onClick, ...p }, ref) => <a ref={ref} href={to} onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) { e.preventDefault(); say('GO ' + to) } }} {...p} />)
const Tall = ({ children, top = 200 }) => <div style={{ paddingTop: top, height: 2400, paddingInline: 16 }}>{children}</div>
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const KIT = { Menu: [M.GlassMenu, M.GlassMenuTrigger, M.GlassMenuContent, M.GlassMenuItem, 'Menu'], Dropdown: [DM.GlassDropdownMenu, DM.GlassDropdownMenuTrigger, DM.GlassDropdownMenuContent, DM.GlassDropdownMenuItem, 'Dropdown'] }
const row = (kind) => () => {
  const [R, T, C, I] = KIT[kind]
  const [open, setOpen] = useState(false)
  return <Tall><table className="w-full"><tbody>{['Ana', 'Beka', 'Cira'].map((n) => <tr key={n} onClick={() => say('ROW ' + n)} className="h-14 border-b"><td>{n}</td><td className="text-end">
    <R><T asChild><Button aria-label={'More ' + n} onClick={(e) => e.stopPropagation()}><Dots /></Button></T><C align="end"><I onSelect={() => say('EDIT ' + n)}>Edit</I><I destructive onSelect={() => { say('ASK ' + n); setOpen(true) }}>Delete</I></C></R></td></tr>)}</tbody></table>
    <D.GlassDialog open={open} onOpenChange={setOpen}><D.GlassDialogContent><D.GlassDialogTitle>Sure?</D.GlassDialogTitle><D.GlassDialogClose>Shut</D.GlassDialogClose></D.GlassDialogContent></D.GlassDialog></Tall>
}
const longs = (kind) => () => { const [R, T, C, I] = KIT[kind]; return <Tall><R><T>Open</T><C>{Array.from({ length: 60 }, (_, i) => <I key={i} onSelect={() => say('SEL ' + i)}>{'Item ' + i}</I>)}</C></R><button onClick={() => say('PAGE')} className="mt-40 block h-80 w-full border">page</button></Tall> }
const works = (kind) => () => {
  const [R, T, C, I] = KIT[kind]
  return <Tall><R onOpenChange={(o) => say(o ? 'OPEN' : 'SHUT')}><T>Open</T><C>
    <I onSelect={async () => { say('A'); await sleep(900); say('A done') }}>Closes</I>
    <I closeOnSelect={false} onSelect={async () => { say('B'); await sleep(900); say('B done') }}>Stays</I>
    <I closeOnSelect={false} onSelect={async () => { say('C'); await sleep(300); throw new Error('server said no') }}>Fails staying</I>
    <I onSelect={async () => { say('D'); await sleep(300); throw new Error('server said no') }}>Fails</I>
    <I onSelect={(e) => { e.preventDefault(); say('E'); return sleep(900) }}>Prevented</I>
    <I disabled onSelect={() => say('OFF')}>Disabled</I>
    <I closeOnSelect={false} onSelect={() => say('F')}>Again</I>
  </C></R></Tall>
}
const Subs = ({ side }) => <><M.GlassMenuItem onSelect={() => say('TOP')}>Top</M.GlassMenuItem><M.GlassMenuSub><M.GlassMenuSubTrigger>One</M.GlassMenuSubTrigger><M.GlassMenuSubContent><M.GlassMenuItem onSelect={() => say('ONE A')}>One a</M.GlassMenuItem><M.GlassMenuSub><M.GlassMenuSubTrigger>Two</M.GlassMenuSubTrigger><M.GlassMenuSubContent><M.GlassMenuItem onSelect={() => say('TWO A')}>Two a</M.GlassMenuItem><M.GlassMenuSub><M.GlassMenuSubTrigger>Three</M.GlassMenuSubTrigger><M.GlassMenuSubContent><M.GlassMenuItem onSelect={() => say('THREE A')}>Three a</M.GlassMenuItem><M.GlassMenuCheckboxItem value="c" onCheckedChange={(c) => say('CHECK ' + c)}>Check</M.GlassMenuCheckboxItem></M.GlassMenuSubContent></M.GlassMenuSub></M.GlassMenuSubContent></M.GlassMenuSub></M.GlassMenuSubContent></M.GlassMenuSub><M.GlassMenuItem onSelect={() => say('LAST')}>Last</M.GlassMenuItem></>

const icon = <svg viewBox="0 0 24 24" className="size-5"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
export const SCENES = {
  fingers: () => <div className="flex flex-col gap-6 p-5" style={{ paddingTop: 60, minHeight: 1800 }}>
    <div data-t="slider"><RangeSlider onChange={(v) => say('V ' + Math.round(v))} /></div>
    <div data-t="switch"><Switch label="Fly" onChange={(v) => say('SW ' + v)} /></div>
    <div data-t="item"><GlassItemGroup aria-label="Rows">{['Ana', 'Beka'].map((n) => <GlassItem key={n} title={n} description="Words" onClick={() => say('ROW ' + n)} swipeActions={[{ label: 'Delete', icon, tone: 'red', removes: true, onSelect: () => say('DEL ' + n) }]} />)}</GlassItemGroup></div>
    <div data-t="tabs"><GlassTabBar aria-label="Bar" items={['One', 'Two', 'Three'].map((t) => ({ value: t, label: t, icon }))} onValueChange={(v) => say('TAB ' + v)} /></div>
    <div data-t="slide" style={{ width: 260 }}><GlassSlideToConfirm onConfirm={() => say('CONFIRM')}>Slide</GlassSlideToConfirm></div>
    <div data-t="number"><GlassNumberInput label="Guests" defaultValue={2} onValueChange={(v) => say('N ' + v)} /></div>
    <div data-t="rating"><GlassRating aria-label="Stars" onValueChange={(v) => say('R ' + v)} /></div>
    <div data-t="knob"><GlassKnob aria-label="Knob" onValueChange={(v) => say('K ' + v)} /></div>
  </div>,
  sheet: () => <Tall><S.GlassSheet onOpenChange={(o) => say(o ? 'OPEN' : 'SHUT')}><S.GlassSheetTrigger>Open</S.GlassSheetTrigger><S.GlassSheetContent><S.GlassSheetTitle>Sheet</S.GlassSheetTitle><S.GlassSheetBody>{Array.from({ length: 50 }, (_, i) => <p key={i} className="py-2">{'Line ' + i}</p>)}<button onClick={() => say('IN')}>in</button></S.GlassSheetBody></S.GlassSheetContent></S.GlassSheet></Tall>,
  look: () => <div className="flex flex-col items-start gap-6 p-6"><div className="flex flex-wrap items-center gap-4">{['', 'h-8 px-3 text-xs', 'h-9', 'size-9 px-0', 'h-14 px-8', 'sm:h-9', 'h-[60px] w-40'].map((c) => <M.GlassMenu key={c}><M.GlassMenuTrigger className={c}>{/size/.test(c) ? <Dots /> : 'M ' + c}</M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuItem>Rename</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu>)}{['', 'h-8 px-3', 'size-9 px-0'].map((c) => <DM.GlassDropdownMenu key={c}><DM.GlassDropdownMenuTrigger className={c}>{/size/.test(c) ? <Dots /> : 'D ' + c}</DM.GlassDropdownMenuTrigger><DM.GlassDropdownMenuContent><DM.GlassDropdownMenuItem>Rename</DM.GlassDropdownMenuItem></DM.GlassDropdownMenuContent></DM.GlassDropdownMenu>)}{['', 'h-8 px-3', 'size-9 px-0'].map((c) => <P.GlassPopover key={c}><P.GlassPopoverTrigger className={c}>{/size/.test(c) ? <Dots /> : 'P ' + c}</P.GlassPopoverTrigger><P.GlassPopoverContent>Words</P.GlassPopoverContent></P.GlassPopover>)}</div>
    <M.GlassMenu><M.GlassMenuTrigger>All rows</M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuGroup><M.GlassMenuLabel>Group</M.GlassMenuLabel><M.GlassMenuItem shortcut="mod+s"><Dots />Save<M.GlassMenuShortcut /></M.GlassMenuItem><M.GlassMenuItem disabled><Dots />Disabled</M.GlassMenuItem><M.GlassMenuItem closeOnSelect={false} onSelect={() => sleep(20000)}><Dots />Loading</M.GlassMenuItem><M.GlassMenuCheckboxItem value="a" defaultChecked>Pinned</M.GlassMenuCheckboxItem><M.GlassMenuCheckboxItem value="b" disabled defaultChecked>Pinned off</M.GlassMenuCheckboxItem></M.GlassMenuGroup><M.GlassMenuSeparator /><M.GlassMenuItem destructive><Dots />Delete</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu></div>,
  stopLink: () => <Tall><table className="w-full"><tbody><tr onClick={() => say('ROW')}><td>Ana</td><td onClick={(e) => e.stopPropagation()}><M.GlassMenu><M.GlassMenuTrigger asChild><Button aria-label="More"><Dots /></Button></M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuItem asChild><Link to="/edit">Edit</Link></M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu></td></tr></tbody></table></Tall>,
  settings: () => <div className="p-4" style={{ height: 2600 }}>{Array.from({ length: 24 }, (_, i) => <div key={i} className="flex h-14 items-center justify-between border-b"><span>{'Setting ' + i}</span><Switch aria-label={'S' + i} onChange={(on) => say('S' + i + ' ' + on)} /></div>)}</div>,
  reactions: () => <Tall top={500}><GlassReactionBar onValueChange={(v) => say('PICK ' + v)} /></Tall>,
  quick: () => <Tall><div className="flex flex-wrap gap-6"><M.GlassMenu onOpenChange={(o) => say(o ? 'OPEN' : 'SHUT')}><M.GlassMenuTrigger>Menu</M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuItem onSelect={() => say('SEL 1')}>First</M.GlassMenuItem><M.GlassMenuItem onSelect={() => say('SEL 2')}>Second</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu>
    <DM.GlassDropdownMenu onOpenChange={(o) => say(o ? 'OPEN' : 'SHUT')}><DM.GlassDropdownMenuTrigger>Drop</DM.GlassDropdownMenuTrigger><DM.GlassDropdownMenuContent><DM.GlassDropdownMenuItem onSelect={() => say('SEL 1')}>First</DM.GlassDropdownMenuItem><DM.GlassDropdownMenuItem onSelect={() => say('SEL 2')}>Second</DM.GlassDropdownMenuItem></DM.GlassDropdownMenuContent></DM.GlassDropdownMenu>
    <P.GlassPopover onOpenChange={(o) => say(o ? 'OPEN' : 'SHUT')}><P.GlassPopoverTrigger>Pop</P.GlassPopoverTrigger><P.GlassPopoverContent><button onClick={() => say('IN')}>Inside</button></P.GlassPopoverContent></P.GlassPopover>
    <GlassPopconfirm title="Sure?" onOpenChange={(o) => say(o ? 'OPEN' : 'SHUT')} onConfirm={() => say('YES')}>Ask</GlassPopconfirm></div></Tall>,
  rowMenu: row('Menu'), rowDropdown: row('Dropdown'),
  longMenu: longs('Menu'), longDropdown: longs('Dropdown'),
  workMenu: works('Menu'), workDropdown: works('Dropdown'),
  subs: () => <Tall><M.GlassMenu><M.GlassMenuTrigger>Open</M.GlassMenuTrigger><M.GlassMenuContent><Subs /></M.GlassMenuContent></M.GlassMenu></Tall>,
  linkTrigger: () => <Tall><div className="flex gap-6">
    <M.GlassMenu><M.GlassMenuTrigger asChild><a href="#nowhere" onClick={() => say('A')}>Plain link</a></M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuItem onSelect={() => say('I1')}>First</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu>
    <DM.GlassDropdownMenu><DM.GlassDropdownMenuTrigger asChild><Link to="/x">Router link</Link></DM.GlassDropdownMenuTrigger><DM.GlassDropdownMenuContent><DM.GlassDropdownMenuItem onSelect={() => say('I2')}>Second</DM.GlassDropdownMenuItem></DM.GlassDropdownMenuContent></DM.GlassDropdownMenu>
    <M.GlassMenu><M.GlassMenuTrigger asChild><Button aria-label="Icon"><Dots /></Button></M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuItem asChild onSelect={() => say('I3')}><Link to="/item">Goes</Link></M.GlassMenuItem><M.GlassMenuItem asChild><a href="#real">Real</a></M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu>
    <P.GlassPopover><P.GlassPopoverTrigger asChild><Button aria-label="Pop"><Dots /></Button></P.GlassPopoverTrigger><P.GlassPopoverContent>Words<GlassSoftButton onClick={() => say('POPBTN')}>Inside</GlassSoftButton></P.GlassPopoverContent></P.GlassPopover>
  </div></Tall>,
  card: () => <Tall><a href="#card" onClick={() => say('CARD')} className="flex items-center justify-between rounded-2xl border p-6"><span>Card</span>
    <span onClick={(e) => { e.preventDefault(); e.stopPropagation() }}><M.GlassMenu><M.GlassMenuTrigger asChild><Button aria-label="More"><Dots /></Button></M.GlassMenuTrigger><M.GlassMenuContent align="end"><M.GlassMenuItem onSelect={() => say('EDIT')}>Edit</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu></span></a>
    <div onClick={() => say('CARD2')} className="relative mt-6 rounded-2xl border p-6"><a href="#over" className="absolute inset-0" aria-label="Over" /><span className="relative"><GlassPopconfirm title="Sure?" onConfirm={() => say('YES')} asChild><Button aria-label="Del" onClick={(e) => e.stopPropagation()}><Dots /></Button></GlassPopconfirm></span></div></Tall>,
  context: () => <Tall top={120}><CM.GlassContextMenu><CM.GlassContextMenuTrigger><div className="h-40 rounded-2xl border p-4">Area <a href="#in" onClick={() => say('INLINK')}>in link</a></div></CM.GlassContextMenuTrigger><CM.GlassContextMenuContent><Subs /></CM.GlassContextMenuContent></CM.GlassContextMenu>
    <ul className="mt-4">{['Ana', 'Beka', 'Cira'].map((n) => <CM.GlassContextMenu key={n}><CM.GlassContextMenuTrigger asChild><li><button className="h-14 w-full border-b text-start" onClick={() => say('ROW ' + n)}>{n}</button></li></CM.GlassContextMenuTrigger><CM.GlassContextMenuContent><CM_Item n={n} /></CM.GlassContextMenuContent></CM.GlassContextMenu>)}</ul>
    <button onClick={() => say('PAGE')} className="mt-10 h-60 w-full border">page</button></Tall>,
  hover: () => <Tall><div className="flex gap-8"><GlassTooltip content="Saves it"><Button aria-label="Tip" onClick={() => say('TIP')}><Dots /></Button></GlassTooltip>
    <H.GlassHoverCard><H.GlassHoverCardTrigger asChild><Link to="/ana">Ana</Link></H.GlassHoverCardTrigger><H.GlassHoverCardContent>About Ana<GlassSoftButton onClick={() => say('FOLLOW')}>Follow</GlassSoftButton></H.GlassHoverCardContent></H.GlassHoverCard></div></Tall>,
  header: () => <div style={{ height: 3000 }}><N.GlassNavbar hideOnScroll><N.GlassNavbarBrand href="#x">Name</N.GlassNavbarBrand><N.GlassNavbarLinks><N.GlassNavbarLink href="#x">Trips</N.GlassNavbarLink></N.GlassNavbarLinks><N.GlassNavbarActions><M.GlassMenu><M.GlassMenuTrigger className="h-10 w-10 px-0" aria-label="More"><Dots /></M.GlassMenuTrigger><M.GlassMenuContent align="end"><M.GlassMenuItem onSelect={() => say('EDIT')}>Edit</M.GlassMenuItem><M.GlassMenuItem>Two</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu></N.GlassNavbarActions></N.GlassNavbar></div>,
  toasts: () => <Tall><GlassToaster /><P.GlassPopover><P.GlassPopoverTrigger>Pop</P.GlassPopoverTrigger><P.GlassPopoverContent><input aria-label="Field" className="border" /><GlassSoftButton onClick={() => toast('Saved ' + Math.random().toFixed(2), { duration: 60000, action: { label: 'Undo', onAction: () => say('UNDO') } })}>Send</GlassSoftButton></P.GlassPopoverContent></P.GlassPopover><input aria-label="Page field" className="ms-10 border" /></Tall>,
  slider: () => <Tall><div style={{ width: 300 }}><RangeSlider defaultValue={40} onChange={(v) => say('V ' + Math.round(v))} /></div><input aria-label="Other" className="mt-10 border" /></Tall>,
  pull: () => <Tall><GlassSelect label="City" options={Array.from({ length: 40 }, (_, i) => ({ value: 'c' + i, label: 'City ' + i }))} onValueChange={(v) => say('V ' + v)} /></Tall>,
}
function CM_Item({ n }) { return <><M.GlassMenuItem onSelect={() => say('OPEN ' + n)}>Open</M.GlassMenuItem><M.GlassMenuItem destructive onSelect={() => say('DEL ' + n)}>Delete</M.GlassMenuItem></> }
