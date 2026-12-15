import { useState, type ReactNode } from 'react'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as P from '@/components/liquid-glass/glass-popover'
import * as M from '@/components/liquid-glass/glass-menu'
import * as DM from '@/components/liquid-glass/glass-dropdown-menu'
import * as T from '@/components/liquid-glass/glass-tooltip'
import * as H from '@/components/liquid-glass/glass-hover-card'
import * as CM from '@/components/liquid-glass/glass-context-menu'
import * as N from '@/components/liquid-glass/glass-navigation-menu'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { createDialogController, } from '@ui-sdk/react/dialog'
import { createDrawerController } from '@ui-sdk/react/drawer'
import { createPopoverController } from '@ui-sdk/react/popover'
import { createMenuController } from '@ui-sdk/react/menu'
import { createHoverCardController } from '@ui-sdk/react/hover-card'
import { createTooltipController } from '@ui-sdk/react/tooltip'
import { createAlertDialogController } from '@ui-sdk/react/alert-dialog'
const w: any = typeof window === 'undefined' ? {} : window
const say = (k: string, v: any) => (w.log ??= []).push(k + ':' + JSON.stringify(v))
const cities = ['Tbilisi', 'Batumi', 'Kutaisi'].map((c) => ({ value: c, label: c }))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1000"><rect width="1500" height="1000" fill="${c}"/></svg>`)}`
type O = any
const Body = ({ children }: { children?: ReactNode }) => <><input aria-label="field" className="w-24 border" />{children}<GlassSoftButton data-in="">Inside</GlassSoftButton></>
/** Every kind: its trigger is marked data-t, what opens contains INNER text */
export const kinds: Record<string, { ui: (p: O, body?: ReactNode, n?: string) => ReactNode; make?: () => any; own?: boolean }> = {
  dialog: { make: createDialogController, ui: (p, b, n = 'INNER') => <D.GlassDialog {...p}><D.GlassDialogTrigger data-t={n}>T{n}</D.GlassDialogTrigger><D.GlassDialogContent data-n={n}><D.GlassDialogTitle>{n}</D.GlassDialogTitle><Body>{b}</Body><D.GlassDialogClose data-x={n}>Shut</D.GlassDialogClose></D.GlassDialogContent></D.GlassDialog> },
  alert: { make: createAlertDialogController, ui: (p, b, n = 'INNER') => <D.GlassDialog alert {...p}><D.GlassDialogTrigger data-t={n}>T{n}</D.GlassDialogTrigger><D.GlassDialogContent data-n={n}><D.GlassDialogTitle>{n}</D.GlassDialogTitle><Body>{b}</Body><D.GlassDialogClose data-x={n}>Shut</D.GlassDialogClose></D.GlassDialogContent></D.GlassDialog> },
  modeless: { make: createDialogController, ui: (p, b, n = 'INNER') => <D.GlassDialog modal={false} {...p}><D.GlassDialogTrigger data-t={n}>T{n}</D.GlassDialogTrigger><D.GlassDialogContent data-n={n}><D.GlassDialogTitle>{n}</D.GlassDialogTitle><Body>{b}</Body><D.GlassDialogClose data-x={n}>Shut</D.GlassDialogClose></D.GlassDialogContent></D.GlassDialog> },
  sheet: { make: createDrawerController, ui: (p, b, n = 'INNER') => <S.GlassSheet {...p}><S.GlassSheetTrigger data-t={n}>T{n}</S.GlassSheetTrigger><S.GlassSheetContent data-n={n}><S.GlassSheetTitle>{n}</S.GlassSheetTitle><Body>{b}</Body><S.GlassSheetClose data-x={n}>Shut</S.GlassSheetClose></S.GlassSheetContent></S.GlassSheet> },
  popover: { make: createPopoverController, ui: (p, b, n = 'INNER') => <P.GlassPopover {...p}><P.GlassPopoverTrigger data-t={n}>T{n}</P.GlassPopoverTrigger><P.GlassPopoverContent data-n={n}><P.GlassPopoverTitle>{n}</P.GlassPopoverTitle><Body>{b}</Body><P.GlassPopoverClose data-x={n}>Shut</P.GlassPopoverClose></P.GlassPopoverContent></P.GlassPopover> },
  hover: { make: createHoverCardController, ui: (p, b, n = 'INNER') => <H.GlassHoverCard {...p}><H.GlassHoverCardTrigger href="#x" data-t={n}>T{n}</H.GlassHoverCardTrigger><H.GlassHoverCardContent data-n={n}><p>{n}</p><Body>{b}</Body></H.GlassHoverCardContent></H.GlassHoverCard> },
  tooltip: { make: createTooltipController, ui: (p, _b, n = 'INNER') => <T.GlassTooltip {...p}><T.GlassTooltipTrigger data-t={n}>T{n}</T.GlassTooltipTrigger><T.GlassTooltipContent data-n={n}>{n}</T.GlassTooltipContent></T.GlassTooltip> },
  menu: { make: createMenuController, ui: (p, _b, n = 'INNER') => <M.GlassMenu {...p}><M.GlassMenuTrigger data-t={n}>T{n}</M.GlassMenuTrigger><M.GlassMenuContent data-n={n}><M.GlassMenuItem>{n}</M.GlassMenuItem><M.GlassMenuItem>Two</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu> },
  dropdown: { make: createMenuController, ui: (p, _b, n = 'INNER') => <DM.GlassDropdownMenu {...p}><DM.GlassDropdownMenuTrigger data-t={n}>T{n}</DM.GlassDropdownMenuTrigger><DM.GlassDropdownMenuContent data-n={n}><DM.GlassDropdownMenuItem>{n}</DM.GlassDropdownMenuItem><DM.GlassDropdownMenuItem>Two</DM.GlassDropdownMenuItem></DM.GlassDropdownMenuContent></DM.GlassDropdownMenu> },
  date: { ui: (p, _b, n = 'INNER') => <div data-t={n}><GlassDatePicker aria-label={n} {...p} /></div> },
  range: { ui: (p, _b, n = 'INNER') => <div data-t={n}><GlassDateRangePicker aria-label={n} {...p} /></div> },
  time: { ui: (p, _b, n = 'INNER') => <div data-t={n}><GlassTimePicker aria-label={n} {...p} /></div> },
  color: { ui: (p, _b, n = 'INNER') => <div data-t={n}><GlassColorPicker label={n} {...p} /></div> },
  emoji: { ui: (p, _b, n = 'INNER') => <div data-t={n}><GlassEmojiPicker {...p} /></div> },
  emojiChild: { ui: (p, _b, n = 'INNER') => <div data-t={n}><GlassEmojiPicker asChild {...p}><GlassSoftButton>T{n}</GlassSoftButton></GlassEmojiPicker></div> },
  confirm: { ui: (p, _b, n = 'INNER') => <div data-t={n}><GlassPopconfirm title={n} {...p}>T{n}</GlassPopconfirm></div> },
  confirmChild: { ui: (p, _b, n = 'INNER') => <div data-t={n}><GlassPopconfirm asChild title={n} {...p}><GlassSoftButton>T{n}</GlassSoftButton></GlassPopconfirm></div> },
  select: { own: true, ui: (_p, _b, n = 'INNER') => <div data-t={n}><GlassSelect label={n} placeholder="Go" options={cities} /></div> },
  combobox: { own: true, ui: (_p, _b, n = 'INNER') => <div data-t={n}><GlassCombobox aria-label={n} options={cities} /></div> },
  multi: { own: true, ui: (_p, _b, n = 'INNER') => <div data-t={n}><GlassMultiSelect aria-label={n} options={cities} /></div> },
  phone: { own: true, ui: (_p, _b, n = 'INNER') => <div data-t={n}><GlassPhoneInput aria-label={n} /></div> },
  command: { ui: (p, _b, n = 'INNER') => <GlassCommandDialog label={n} {...p} items={[{ value: 'a', label: n + ' trip' }]}><D.GlassDialogTrigger data-t={n}>T{n}</D.GlassDialogTrigger></GlassCommandDialog> },
  lightbox: { ui: (p, _b, n = 'INNER') => <GlassLightbox label={n} {...p}><span data-t={n}><GlassLightboxImage src={pic('#0a84ff')} alt="Blue" width={60} height={40} style={{ width: 60, height: 40 }} /></span></GlassLightbox> },
  tour: { ui: (p, _b, n = 'INNER') => <GlassTour {...p} steps={[{ title: n, content: 'One.' }, { title: n + '2', content: 'Two.' }]} /> },
  window: { ui: (p, _b, n = 'INNER') => <GlassFloatingWindow {...p} title={n} corner="bottom-end"><GlassSoftButton>Words</GlassSoftButton></GlassFloatingWindow> },
}
const kindsWrap = {
  P: ({ children, name }: any) => <P.GlassPopover onOpenChange={(x: any) => say(name, x)}><P.GlassPopoverTrigger data-t={name}>T{name}</P.GlassPopoverTrigger><P.GlassPopoverContent><P.GlassPopoverTitle>{name}</P.GlassPopoverTitle><input aria-label="kept" defaultValue="kept" />{children}<GlassSoftButton data-last="">last</GlassSoftButton></P.GlassPopoverContent></P.GlassPopover>,
  D: ({ children }: any) => <D.GlassDialog onOpenChange={(x: any) => say('DLG', x)}><D.GlassDialogTrigger data-t="DLG">TDLG</D.GlassDialogTrigger><D.GlassDialogContent><D.GlassDialogTitle>DLG</D.GlassDialogTitle>{children}</D.GlassDialogContent></D.GlassDialog>,
}
const YOURS = ['tour', 'window']
/** mode: u, c, d, k (controller), r (refuses to close) , n (null open: no open prop but onOpenChange) */
export function One({ kind, mode, name = 'INNER', body }: { kind: string; mode: string; name?: string; body?: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [ctl] = useState(() => (mode === 'k' ? kinds[kind].make?.() : undefined))
  const on = (o: any) => { say(name, o); if (mode === 'c' || (mode === 'r' && o)) setOpen(o) }
  const p: any = mode === 'c' || mode === 'r' ? { open, onOpenChange: on } : mode === 'd' ? { defaultOpen: true, onOpenChange: on } : mode === 'k' ? { controller: ctl, onOpenChange: on } : { ...(kind === 'window' ? { defaultOpen: false } : null), onOpenChange: on }
  w['set' + name] = (o: boolean) => (ctl ? (o ? ctl.open() : ctl.close()) : setOpen(o))
  const go = YOURS.includes(kind) || mode === 'c' ? <GlassSoftButton data-go={name} onClick={() => setOpen(true)}>Go{name}</GlassSoftButton> : null
  return <>{go}{kinds[kind].ui(p, body, name)}</>
}
export default {
  all: () => {
    const [s, set] = useState<any>(null)
    w.show = set
    return <div className="flex flex-col items-start gap-3"><button data-before="">before</button>
      {s && <div key={s.key} className="flex flex-wrap items-start gap-2">{s.host ? <One kind={s.host} mode={s.hostMode ?? 'u'} name="OUTER" body={<One kind={s.kind} mode={s.mode} />} /> : <One kind={s.kind} mode={s.mode} />}{s.two && <One kind={s.two} mode={s.mode} name="SECOND" />}</div>}
      <button data-after="">after</button></div>
  },
  // Each: things a developer builds. window.log hears all.
  menudialog: () => { const [o, s] = useState(false); return <kindsWrap.P name="OUTER"><M.GlassMenu onOpenChange={(x: any) => say('menu', x)}><M.GlassMenuTrigger data-m="">More</M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuItem onSelect={() => s(true)}>Rename</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu><D.GlassDialog open={o} onOpenChange={(x: any) => { say('INNER', x); s(x) }}><D.GlassDialogContent><D.GlassDialogTitle>INNER</D.GlassDialogTitle><input aria-label="field" /><D.GlassDialogClose>Shut</D.GlassDialogClose></D.GlassDialogContent></D.GlassDialog></kindsWrap.P> },
  beside: () => { const [o, s] = useState(false); return <><kindsWrap.P name="OUTER"><GlassSoftButton data-go="INNER" onClick={() => s(true)}>Go</GlassSoftButton></kindsWrap.P><D.GlassDialog open={o} onOpenChange={(x: any) => { say('INNER', x); s(x) }}><D.GlassDialogContent><D.GlassDialogTitle>INNER</D.GlassDialogTitle><input aria-label="field" /></D.GlassDialogContent></D.GlassDialog></> },
  forms: () => { const [n, s] = useState(0); return <form data-outer="" onSubmit={(e) => { e.preventDefault(); say('outerform', 1) }}><P.GlassPopover onOpenChange={(x: any) => say('OUTER', x)}><P.GlassPopoverTrigger data-t="OUTER">T</P.GlassPopoverTrigger><P.GlassPopoverContent><P.GlassPopoverTitle>OUTER</P.GlassPopoverTitle>words {n}<input aria-label="field" name="a" /><P.GlassPopoverClose>Shut</P.GlassPopoverClose></P.GlassPopoverContent></P.GlassPopover>
    <GlassPopconfirm title="sure" onOpenChange={(x: any) => say('PC', x)} onConfirm={() => say('confirmed', 1)}>Ask</GlassPopconfirm><GlassEmojiPicker onOpenChange={(x: any) => say('EM', x)} onEmojiSelect={(x: any) => say('emoji', x)} /><GlassColorPicker label="col" onOpenChange={(x: any) => say('CO', x)} /><GlassDatePicker aria-label="day" name="d" onOpenChange={(x: any) => say('DA', x)} /><GlassTimePicker aria-label="time" onOpenChange={(x: any) => say('TI', x)} /><M.GlassMenu><M.GlassMenuTrigger data-m="">More</M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuItem>One</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu><GlassSelect label="City" placeholder="Go" options={cities} />
    <button onClick={() => s(n + 1)}>send</button></form> },
  dialogform: () => <kindsWrap.D><form method="dialog" onSubmit={() => say('submitted', 1)}><input aria-label="field" required /><P.GlassPopover onOpenChange={(x: any) => say('POP', x)}><P.GlassPopoverTrigger data-p="">Pop</P.GlassPopoverTrigger><P.GlassPopoverContent><form method="dialog" onSubmit={(e) => { e.stopPropagation(); say('inner submitted', 1) }}><input aria-label="inner" required /><P.GlassPopoverClose type="submit">Save</P.GlassPopoverClose></form></P.GlassPopoverContent></P.GlassPopover><D.GlassDialogClose type="submit">Send</D.GlassDialogClose></form></kindsWrap.D>,
  swap: () => { const [o, s] = useState<string | null>(null); w.go = s; return <>{['A', 'B'].map((k) => <D.GlassDialog key={k} open={o === k} onOpenChange={(x: any) => { say(k, x); s(x ? k : null) }}><D.GlassDialogContent><D.GlassDialogTitle>{k + 'title'}</D.GlassDialogTitle><input aria-label={'field' + k} /><GlassSoftButton data-next={k} onClick={() => s(k === 'A' ? 'B' : 'A')}>other</GlassSoftButton></D.GlassDialogContent></D.GlassDialog>)}<button data-t="" onClick={() => s('A')}>open</button></> },
  nav: () => { const [o, s] = useState(false); const inner = w.inner ?? 'dialog'; return <><N.GlassNavigationMenu onValueChange={(x: any) => say('NAV', x)}><N.GlassNavigationMenuItem value="one"><N.GlassNavigationMenuTrigger data-t="OUTER">Products</N.GlassNavigationMenuTrigger><N.GlassNavigationMenuContent><N.GlassNavigationMenuLink href="#a">A link</N.GlassNavigationMenuLink><GlassSoftButton data-go="INNER" onClick={() => s(true)}>Go</GlassSoftButton><GlassSelect label="City" placeholder="Go" options={cities} /><D.GlassDialog open={o} onOpenChange={(x: any) => { say('INNER', x); s(x) }}><D.GlassDialogContent><D.GlassDialogTitle>INNER</D.GlassDialogTitle><input aria-label="field" /></D.GlassDialogContent></D.GlassDialog><kindsWrap.P name="POP"><i /></kindsWrap.P></N.GlassNavigationMenuContent></N.GlassNavigationMenuItem><N.GlassNavigationMenuItem value="two"><N.GlassNavigationMenuTrigger>Docs</N.GlassNavigationMenuTrigger><N.GlassNavigationMenuContent><N.GlassNavigationMenuLink href="#b">B link</N.GlassNavigationMenuLink></N.GlassNavigationMenuContent></N.GlassNavigationMenuItem></N.GlassNavigationMenu><button data-after="">after</button></> },
  windowpop: () => { const [o, s] = useState(true); w.setO = s; return <><button data-before="">b</button><GlassFloatingWindow open={o} onOpenChange={(x: any) => { say('W', x); s(x) }} title="Win" corner="top-start"><kindsWrap.P name="OUTER"><i /></kindsWrap.P><GlassSelect label="City" placeholder="Go" options={cities} /></GlassFloatingWindow></> },
  tipped: () => <T.GlassTooltip onOpenChange={(x: any) => say('TIP', x)}><T.GlassTooltipTrigger asChild><span><kindsWrap.P name="OUTER"><i /></kindsWrap.P></span></T.GlassTooltipTrigger><T.GlassTooltipContent>tipwords</T.GlassTooltipContent></T.GlassTooltip>,
  refuse: () => { const [n, s] = useState(0); return <P.GlassPopover onOpenChange={(x: any, d: any) => { say('OUTER', x + ' ' + d.reason); if (!x && n < 1) { d.cancel(); s(1) } }}><P.GlassPopoverTrigger data-t="OUTER">T</P.GlassPopoverTrigger><P.GlassPopoverContent><P.GlassPopoverTitle>OUTER</P.GlassPopoverTitle><input aria-label="field" /></P.GlassPopoverContent></P.GlassPopover> },
  ...Object.fromEntries(Object.keys(kinds).filter((k) => !kinds[k].own).flatMap((k) => [['ssr-' + k, () => <One kind={k} mode="d" />], ['ssrc-' + k, () => <>{kinds[k].ui({ open: true, onOpenChange: (x: any) => say(k, x) })}</>]])),
  cal: () => { const [o, s] = useState(false); const ev = [{ value: 'a', label: 'Standup', start: '2026-05-06T10:00', end: '2026-05-06T12:00' }, { value: 'b', label: 'Lunch', start: '2026-05-07T10:00', end: '2026-05-07T12:00' }]; return <div className="w-full"><GlassEventCalendar className="h-[600px]" defaultDate="2026-05-06" defaultEvents={ev as any} renderEvent={(e: any) => <div>OUTER {e.label}<input aria-label="kept" /><GlassSoftButton data-go="INNER" onClick={() => s(true)}>Go</GlassSoftButton><kindsWrap.P name="POP"><i /></kindsWrap.P><GlassSelect label="City" placeholder="Go" options={cities} /><D.GlassDialog open={o} onOpenChange={(x: any) => { say('INNER', x); s(x) }}><D.GlassDialogContent><D.GlassDialogTitle>INNER</D.GlassDialogTitle><input aria-label="field" /></D.GlassDialogContent></D.GlassDialog></div>} /></div> },
  popform: () => <P.GlassPopover onOpenChange={(x: any) => say('POP', x)}><P.GlassPopoverTrigger data-t="">Pop</P.GlassPopoverTrigger><P.GlassPopoverContent><form method="dialog" onSubmit={(e) => { say('submitted', new FormData(e.currentTarget).get('a')) }}><input aria-label="inner" name="a" required /><P.GlassPopoverClose type="submit">Save</P.GlassPopoverClose></form></P.GlassPopoverContent></P.GlassPopover>,
  popform2: () => <P.GlassPopover onOpenChange={(x: any) => say('POP', x)}><P.GlassPopoverTrigger data-t="">Pop</P.GlassPopoverTrigger><P.GlassPopoverContent><form method="dialog" onSubmit={(e) => { e.stopPropagation(); say('submitted', new FormData(e.currentTarget).get('a')) }}><input aria-label="inner" name="a" required /><P.GlassPopoverClose type="submit">Save</P.GlassPopoverClose></form></P.GlassPopoverContent></P.GlassPopover>,
  sheetform: () => <S.GlassSheet onOpenChange={(x: any) => say('POP', x)}><S.GlassSheetTrigger data-t="">Pop</S.GlassSheetTrigger><S.GlassSheetContent><S.GlassSheetTitle>s</S.GlassSheetTitle><form method="dialog" onSubmit={(e) => { say('submitted', new FormData(e.currentTarget).get('a')) }}><input aria-label="inner" name="a" required /><S.GlassSheetClose type="submit">Save</S.GlassSheetClose></form></S.GlassSheetContent></S.GlassSheet>,
  popin: () => <kindsWrap.D><P.GlassPopover onOpenChange={(x: any) => say('POP', x)}><P.GlassPopoverTrigger data-p="">Pop</P.GlassPopoverTrigger><P.GlassPopoverContent><form method="dialog" onSubmit={(e) => { say('submitted', new FormData(e.currentTarget).get('a')) }}><input aria-label="inner" name="a" required /><P.GlassPopoverClose type="submit">Save</P.GlassPopoverClose></form></P.GlassPopoverContent></P.GlassPopover></kindsWrap.D>,
  route: () => { const [o, s] = useState(true); w.leave = () => s(false); return o ? <><kindsWrap.D><kindsWrap.P name="OUTER"><One kind="sheet" mode="c" /></kindsWrap.P></kindsWrap.D></> : <button data-after="">other page</button> },
} as Record<string, any>
