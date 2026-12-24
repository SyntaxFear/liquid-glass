import { useState } from 'react'
import { Page } from './parts'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as P from '@/components/liquid-glass/glass-popover'
import * as H from '@/components/liquid-glass/glass-hover-card'
import * as N from '@/components/liquid-glass/glass-navigation-menu'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const q = new URLSearchParams(location.search), log = ((window as any).__log = [] as string[])
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1000"><rect width="1500" height="1000" fill="#0a84ff"/></svg>')}`
type O = { open: boolean; onOpenChange: (o: boolean) => void }
const foot = <D.GlassDialogFooter><D.GlassDialogClose>Shut</D.GlassDialogClose></D.GlassDialogFooter>
const inners: Record<string, (p: O) => React.ReactNode> = {
  none: () => null,
  dialog: (p) => <D.GlassDialog {...p}><D.GlassDialogContent data-t="in"><D.GlassDialogTitle>Inner</D.GlassDialogTitle>{foot}</D.GlassDialogContent></D.GlassDialog>,
  alert: (p) => <D.GlassDialog alert {...p}><D.GlassDialogContent data-t="in"><D.GlassDialogTitle>Inner</D.GlassDialogTitle>{foot}</D.GlassDialogContent></D.GlassDialog>,
  sheet: (p) => <S.GlassSheet {...p}><S.GlassSheetContent data-t="in"><S.GlassSheetTitle>Edit the stop</S.GlassSheetTitle><input aria-label="field" defaultValue="Mestia" className="h-10 rounded-full bg-current/10 px-4" /><S.GlassSheetFooter><S.GlassSheetClose>Cancel</S.GlassSheetClose><S.GlassSheetClose variant="solid">Save</S.GlassSheetClose></S.GlassSheetFooter></S.GlassSheetContent></S.GlassSheet>,
  command: (p) => <GlassCommandDialog label="Inner" {...p} items={[{ value: 'a', label: 'New trip' }]} />,
  lightbox: (p) => <GlassLightbox label="Inner" {...p}><GlassLightboxImage src={pic} alt="Blue" width={60} height={40} style={{ width: 60, height: 40 }} /></GlassLightbox>,
  tour: (p) => <GlassTour {...p} steps={[{ title: 'Inner', content: 'One.' }]} />,
  window: (p) => <GlassFloatingWindow {...p} title="Inner" corner="bottom-end"><p data-t="in">Words</p><input aria-label="field" /></GlassFloatingWindow>,
}
export default function Scene() {
  const host = q.get('h')!, kind = q.get('i')!
  const [open, setOpen] = useState(false)
  const inner = inners[kind]({ open, onOpenChange: (o) => { log.push('inner ' + o); setOpen(o) } })
  const heard = (n: any, d?: any) => { log.push('outer ' + n + ' ' + (d?.reason ?? '')) }
  const body = <div className="flex flex-col gap-2"><GlassSoftButton onClick={() => { log.push('press'); setOpen(true) }}>Edit</GlassSoftButton>{kind === 'none' && <><GlassSoftButton onClick={() => toast('Saved', { duration: 60000, description: 'All of it', action: { label: 'Undo', onAction: () => log.push('undo') } } as any)}>Say</GlassSoftButton><GlassSelect label="City" placeholder="Choose" options={[{ value: 'a', label: 'Tbilisi' }, { value: 'b', label: 'Batumi' }]} onValueChange={(v) => void log.push('city ' + v)} /></>}{inner}</div>
  const hosts: Record<string, () => React.ReactNode> = {
    popover: () => <P.GlassPopover onOpenChange={heard}><P.GlassPopoverTrigger>Host</P.GlassPopoverTrigger><P.GlassPopoverContent data-t="host"><P.GlassPopoverTitle>Day two</P.GlassPopoverTitle>{body}</P.GlassPopoverContent></P.GlassPopover>,
    hover: () => <H.GlassHoverCard onOpenChange={heard}><H.GlassHoverCardTrigger href="#x">Host</H.GlassHoverCardTrigger><H.GlassHoverCardContent data-t="host"><p>Day two</p>{body}</H.GlassHoverCardContent></H.GlassHoverCard>,
    calendar: () => <div className="w-full"><GlassEventCalendar events={[{ value: 'a', label: 'Host', start: '2026-10-14T10:00', end: '2026-10-14T12:00' }] as any} view="day" views={['day']} now="2026-10-14T09:40" from="08:00" to="14:00" className="h-[26rem] w-full" renderEvent={() => <div data-t="host"><b>Day two</b>{body}</div>} /></div>,
    nav: () => <N.GlassNavigationMenu aria-label="Main" onValueChange={heard}><N.GlassNavigationMenuItem value="t"><N.GlassNavigationMenuTrigger>Host</N.GlassNavigationMenuTrigger><N.GlassNavigationMenuContent data-t="host">{body}<N.GlassNavigationMenuLink href="#x">Routes</N.GlassNavigationMenuLink></N.GlassNavigationMenuContent></N.GlassNavigationMenuItem></N.GlassNavigationMenu>,
  }
  hosts.sheetpop = () => <S.GlassSheet defaultOpen><S.GlassSheetContent><S.GlassSheetTitle>Around</S.GlassSheetTitle>{hosts.popover()}</S.GlassSheetContent></S.GlassSheet>
  return <><Page tall={false}><button id="before">before</button>{hosts[host]()}<button id="after">after</button><P.GlassPopover><P.GlassPopoverTrigger>Beside</P.GlassPopoverTrigger><P.GlassPopoverContent data-t="beside">Other<button>x</button></P.GlassPopoverContent></P.GlassPopover></Page><GlassToaster /></>
}
