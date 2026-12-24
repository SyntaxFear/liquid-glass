import { useState } from 'react'
import { Page } from './parts'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as P from '@/components/liquid-glass/glass-popover'
import * as H from '@/components/liquid-glass/glass-hover-card'
import * as M from '@/components/liquid-glass/glass-menu'
import * as DM from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
const q = new URLSearchParams(location.search), w = window as any, log = (w.__log = [] as string[])
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1000"><rect width="1500" height="1000" fill="#0a84ff"/></svg>')}`
const I = <span data-inner="">Inner</span>
const inners: Record<string, (p: any) => React.ReactNode> = {
  dialog: (p) => <D.GlassDialog {...p}><D.GlassDialogTrigger>Go</D.GlassDialogTrigger><D.GlassDialogContent><D.GlassDialogTitle>{I}</D.GlassDialogTitle></D.GlassDialogContent></D.GlassDialog>,
  alert: (p) => <D.GlassDialog alert {...p}><D.GlassDialogTrigger>Go</D.GlassDialogTrigger><D.GlassDialogContent><D.GlassDialogTitle>{I}</D.GlassDialogTitle></D.GlassDialogContent></D.GlassDialog>,
  sheet: (p) => <S.GlassSheet {...p}><S.GlassSheetTrigger>Go</S.GlassSheetTrigger><S.GlassSheetContent><S.GlassSheetTitle>{I}</S.GlassSheetTitle></S.GlassSheetContent></S.GlassSheet>,
  popover: (p) => <P.GlassPopover {...p}><P.GlassPopoverTrigger>Go</P.GlassPopoverTrigger><P.GlassPopoverContent><P.GlassPopoverTitle>{I}</P.GlassPopoverTitle></P.GlassPopoverContent></P.GlassPopover>,
  hover: (p) => <H.GlassHoverCard {...p}><H.GlassHoverCardTrigger href="#x">Go</H.GlassHoverCardTrigger><H.GlassHoverCardContent>{I}</H.GlassHoverCardContent></H.GlassHoverCard>,
  menu: (p) => <M.GlassMenu {...p}><M.GlassMenuTrigger>Go</M.GlassMenuTrigger><M.GlassMenuContent><M.GlassMenuItem>{I}</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu>,
  dropdown: (p) => <DM.GlassDropdownMenu {...p}><DM.GlassDropdownMenuTrigger>Go</DM.GlassDropdownMenuTrigger><DM.GlassDropdownMenuContent><DM.GlassDropdownMenuItem>{I}</DM.GlassDropdownMenuItem></DM.GlassDropdownMenuContent></DM.GlassDropdownMenu>,
  command: (p) => <GlassCommandDialog label="Inner" {...p} items={[{ value: 'a', label: 'New trip' }]}><D.GlassDialogTrigger>Go</D.GlassDialogTrigger></GlassCommandDialog>,
  lightbox: (p) => <GlassLightbox label="Inner" {...p}><GlassLightboxImage src={pic} alt="Blue" width={60} height={40} style={{ width: 60, height: 40 }} /></GlassLightbox>,
  tour: (p) => <GlassTour {...p} steps={[{ title: I, content: 'One.' }]} />,
  window: (p) => <GlassFloatingWindow {...p} title="Inner">{I}</GlassFloatingWindow>,
  popconfirm: (p) => <GlassPopconfirm {...p} title={I}>Go</GlassPopconfirm>,
  emoji: (p) => <GlassEmojiPicker {...p}>Go</GlassEmojiPicker>,
  range: (p) => <GlassDateRangePicker {...p} aria-label="Dates" />,
  date: (p) => <GlassDatePicker {...p} aria-label="Date" />,
  time: (p) => <GlassTimePicker {...p} aria-label="Time" />,
  color: (p) => <GlassColorPicker {...p} label="Hue" />,
}
export default function Scene() {
  const host = q.get('h')!, kind = q.get('i')!, yours = q.get('c') === '1', kept = q.get('k') ? { keepMounted: true } : {}
  const [outer, setOuter] = useState(false), [open, setOpen] = useState(false)
  w.setOuter = setOuter; w.setInner = setOpen
  const told = (o: boolean) => { log.push('in ' + o); if (yours) setOpen(o) }
  const inner = inners[kind]({ onOpenChange: told, ...(yours ? { open } : null) })
  const o = { open: outer, onOpenChange: (n: boolean) => { log.push('out ' + n); setOuter(n) } }
  const mine = <div className="flex min-h-40 flex-col gap-2" data-host=""><GlassSoftButton onClick={() => setOpen(true)}>Mine</GlassSoftButton>{inner}</div>
  const hosts: Record<string, () => React.ReactNode> = {
    dialog: () => <D.GlassDialog {...o}><D.GlassDialogTrigger>Host</D.GlassDialogTrigger><D.GlassDialogContent {...kept}><D.GlassDialogTitle>Outer</D.GlassDialogTitle>{mine}</D.GlassDialogContent></D.GlassDialog>,
    sheet: () => <S.GlassSheet {...o}><S.GlassSheetTrigger>Host</S.GlassSheetTrigger><S.GlassSheetContent {...kept}><S.GlassSheetTitle>Outer</S.GlassSheetTitle>{mine}</S.GlassSheetContent></S.GlassSheet>,
    popover: () => <P.GlassPopover {...o}><P.GlassPopoverTrigger>Host</P.GlassPopoverTrigger><P.GlassPopoverContent {...kept}><P.GlassPopoverTitle>Outer</P.GlassPopoverTitle>{mine}</P.GlassPopoverContent></P.GlassPopover>,
    hover: () => <H.GlassHoverCard {...o}><H.GlassHoverCardTrigger href="#x">Host</H.GlassHoverCardTrigger><H.GlassHoverCardContent {...kept}><p>Outer</p>{mine}</H.GlassHoverCardContent></H.GlassHoverCard>,
  }
  return <Page tall={false}>{hosts[host]()}</Page>
}
