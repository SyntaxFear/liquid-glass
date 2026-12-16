import { useState } from 'react'
import { Page, long } from './parts'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as P from '@/components/liquid-glass/glass-popover'
import * as M from '@/components/liquid-glass/glass-menu'
import * as DM from '@/components/liquid-glass/glass-dropdown-menu'
import * as H from '@/components/liquid-glass/glass-hover-card'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const q = new URLSearchParams(location.search), log = ((window as any).__log = [] as string[])
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1000"><rect width="1500" height="1000" fill="${c}"/></svg>`)}`
type O = { open: boolean; onOpenChange: (o: boolean) => void }
const inners: Record<string, (p: O) => React.ReactNode> = {
  dialog: (p) => <D.GlassDialog {...p}><D.GlassDialogContent data-t="in"><D.GlassDialogTitle>Inner</D.GlassDialogTitle><D.GlassDialogFooter><D.GlassDialogClose>Shut</D.GlassDialogClose></D.GlassDialogFooter></D.GlassDialogContent></D.GlassDialog>,
  alert: (p) => <D.GlassDialog alert {...p}><D.GlassDialogContent data-t="in"><D.GlassDialogTitle>Inner</D.GlassDialogTitle><D.GlassDialogFooter><D.GlassDialogClose>Shut</D.GlassDialogClose></D.GlassDialogFooter></D.GlassDialogContent></D.GlassDialog>,
  sheet: (p) => <S.GlassSheet {...p}><S.GlassSheetContent data-t="in"><S.GlassSheetTitle>Inner</S.GlassSheetTitle><input aria-label="field" /><S.GlassSheetClose>Shut</S.GlassSheetClose></S.GlassSheetContent></S.GlassSheet>,
  command: (p) => <GlassCommandDialog label="Inner" {...p} items={[{ value: 'a', label: 'New trip' }]} />,
  lightbox: (p) => <GlassLightbox label="Inner" {...p}><GlassLightboxImage src={pic('#0a84ff')} alt="Blue" width={60} height={40} style={{ width: 60, height: 40 }} /></GlassLightbox>,
  tour: (p) => <GlassTour {...p} steps={[{ title: 'Inner', content: 'One.' }]} />,
  window: (p) => <GlassFloatingWindow {...p} title="Inner" corner="bottom-end"><p>Words</p></GlassFloatingWindow>,
  popover: (p) => <P.GlassPopover {...p}><P.GlassPopoverTrigger>InnerTrigger</P.GlassPopoverTrigger><P.GlassPopoverContent data-t="in"><P.GlassPopoverTitle>Inner</P.GlassPopoverTitle></P.GlassPopoverContent></P.GlassPopover>,
}
const withTrigger: Record<string, (f: (o: boolean) => void) => React.ReactNode> = {
  dialog: (f) => <D.GlassDialog onOpenChange={f}><D.GlassDialogTrigger>Go</D.GlassDialogTrigger><D.GlassDialogContent data-t="in"><D.GlassDialogTitle>Inner</D.GlassDialogTitle><D.GlassDialogFooter><D.GlassDialogClose>Shut</D.GlassDialogClose></D.GlassDialogFooter></D.GlassDialogContent></D.GlassDialog>,
  sheet: (f) => <S.GlassSheet onOpenChange={f}><S.GlassSheetTrigger>Go</S.GlassSheetTrigger><S.GlassSheetContent data-t="in"><S.GlassSheetTitle>Inner</S.GlassSheetTitle><input aria-label="field" /></S.GlassSheetContent></S.GlassSheet>,
  command: (f) => <GlassCommandDialog label="Inner" onOpenChange={f} items={[{ value: 'a', label: 'New trip' }]}><D.GlassDialogTrigger>Go</D.GlassDialogTrigger></GlassCommandDialog>,
}
export default function Scene() {
  const host = q.get('h')!, kind = q.get('i')!, place = q.get('p') ?? 'in', yours = q.get('c') !== '0'
  const [open, setOpen] = useState(false), [outer, setOuter] = useState(false)
  const inner = q.get('u') === '1' ? withTrigger[kind]((o: boolean) => { log.push('inner ' + o) }) : inners[kind]({ open, onOpenChange: (o) => { log.push('inner ' + o); setOpen(o) } })
  const go = () => { log.push('press'); setOpen(true) }
  const o = { onOpenChange: (n: boolean, d?: any) => { log.push('outer ' + n + ' ' + (d?.reason ?? '')); setOuter(n) }, ...(yours ? { open: outer } : null) } as any
  const own = q.get('u') === '1'
  const btn = own ? null : <GlassSoftButton onClick={go}>Go</GlassSoftButton>, isIn = place === 'in'
  const hosts: Record<string, () => React.ReactNode> = {
    popover: () => <P.GlassPopover {...o}><P.GlassPopoverTrigger>Host</P.GlassPopoverTrigger><P.GlassPopoverContent data-t="host"><P.GlassPopoverTitle>Outer</P.GlassPopoverTitle><input aria-label="x" defaultValue="kept" />{btn}{isIn && inner}</P.GlassPopoverContent></P.GlassPopover>,
    menu: () => <M.GlassMenu {...o}><M.GlassMenuTrigger>Host</M.GlassMenuTrigger><M.GlassMenuContent data-t="host"><M.GlassMenuItem onSelect={go}>Go</M.GlassMenuItem><M.GlassMenuItem>Two</M.GlassMenuItem>{isIn && inner}</M.GlassMenuContent></M.GlassMenu>,
    dropdown: () => <DM.GlassDropdownMenu {...o}><DM.GlassDropdownMenuTrigger>Host</DM.GlassDropdownMenuTrigger><DM.GlassDropdownMenuContent data-t="host"><DM.GlassDropdownMenuItem onSelect={go}>Go</DM.GlassDropdownMenuItem><DM.GlassDropdownMenuItem>Two</DM.GlassDropdownMenuItem>{isIn && inner}</DM.GlassDropdownMenuContent></DM.GlassDropdownMenu>,
    dialog: () => <D.GlassDialog {...o}><D.GlassDialogTrigger>Host</D.GlassDialogTrigger><D.GlassDialogContent data-t="host"><D.GlassDialogTitle>Outer</D.GlassDialogTitle>{btn}{isIn && inner}</D.GlassDialogContent></D.GlassDialog>,
    modeless: () => <D.GlassDialog modal={false} {...o}><D.GlassDialogTrigger>Host</D.GlassDialogTrigger><D.GlassDialogContent data-t="host"><D.GlassDialogTitle>Outer</D.GlassDialogTitle>{btn}{isIn && inner}</D.GlassDialogContent></D.GlassDialog>,
    sheet: () => <S.GlassSheet {...o}><S.GlassSheetTrigger>Host</S.GlassSheetTrigger><S.GlassSheetContent data-t="host"><S.GlassSheetTitle>Outer</S.GlassSheetTitle>{btn}{isIn && inner}</S.GlassSheetContent></S.GlassSheet>,
    hover: () => <H.GlassHoverCard {...o}><H.GlassHoverCardTrigger href="#x">Host</H.GlassHoverCardTrigger><H.GlassHoverCardContent data-t="host"><p>Outer</p>{btn}{isIn && inner}</H.GlassHoverCardContent></H.GlassHoverCard>,
  }
  hosts.sheetpop = () => <S.GlassSheet defaultOpen><S.GlassSheetContent><S.GlassSheetTitle>Around</S.GlassSheetTitle>{hosts.popover()}</S.GlassSheetContent></S.GlassSheet>
  hosts.dialogpop = () => <D.GlassDialog defaultOpen><D.GlassDialogContent><D.GlassDialogTitle>Around</D.GlassDialogTitle>{hosts.popover()}</D.GlassDialogContent></D.GlassDialog>
  return <><Page tall={false}>{hosts[host]()}{!isIn && inner}</Page><GlassToaster /></>
}
