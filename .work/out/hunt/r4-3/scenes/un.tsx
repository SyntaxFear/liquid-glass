import { useState } from 'react'
import { Page } from './parts'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import * as N from '@/components/liquid-glass/glass-navigation-menu'
import * as P from '@/components/liquid-glass/glass-popover'
const q = new URLSearchParams(location.search), w = window as any, log = (w.__log = [] as string[])
function Details({ event, remove }: any) {
  const [edit, setEdit] = useState(false), [ask, setAsk] = useState(false)
  return <div className="flex flex-col gap-2"><b>{event.label}</b><GlassSoftButton onClick={() => setEdit(true)}>Edit</GlassSoftButton><GlassSoftButton onClick={() => setAsk(true)}>Delete</GlassSoftButton>
    <S.GlassSheet open={edit} onOpenChange={setEdit}><S.GlassSheetContent data-t="in"><S.GlassSheetTitle>Edit it</S.GlassSheetTitle><input aria-label="field" /></S.GlassSheetContent></S.GlassSheet>
    <D.GlassDialog alert open={ask} onOpenChange={setAsk}><D.GlassDialogContent data-t="in"><D.GlassDialogTitle>Delete it?</D.GlassDialogTitle><D.GlassDialogFooter><D.GlassDialogClose>Keep</D.GlassDialogClose><D.GlassDialogClose onClick={remove}>Yes</D.GlassDialogClose></D.GlassDialogFooter></D.GlassDialogContent></D.GlassDialog></div>
}
export default function Scene() {
  const kind = q.get('i')!
  const [open, setOpen] = useState(false), [ev, setEv] = useState([{ value: 'a', label: 'Kick-off', start: '2026-10-14T10:00', end: '2026-10-14T12:00' }]), [f, setF] = useState([] as any[])
  w.setOuter = setOpen
  const inner: Record<string, () => React.ReactNode> = {
    search: () => <GlassSearch label="Search" layers={[{ value: 'p', label: 'Pages', items: [{ value: 'n1', label: 'New note' }, { value: 'n2', label: 'Night' }] }]} onAction={() => { log.push('chosen'); setOpen(false) }} />,
    filters: () => <GlassFilters fields={[{ value: 'name', label: 'Name', type: 'text' }] as any} value={f} onValueChange={setF as any} />,
    message: () => <GlassMessage name="Nino" reactions={[]} onReact={() => {}}>Hello there</GlassMessage>,
    calendar: () => <GlassEventCalendar events={ev as any} onEventsChange={setEv as any} view="day" views={['day']} now="2026-10-14T09:40" from="08:00" to="14:00" className="h-[26rem] w-full" renderEvent={(event: any) => <Details event={event} remove={() => setEv([])} />} />,
    nav: () => <N.GlassNavigationMenu aria-label="Main"><N.GlassNavigationMenuItem value="t"><N.GlassNavigationMenuTrigger>Travel</N.GlassNavigationMenuTrigger><N.GlassNavigationMenuContent><N.GlassNavigationMenuLink href="#x" onClick={() => setOpen(false)}>Routes</N.GlassNavigationMenuLink></N.GlassNavigationMenuContent></N.GlassNavigationMenuItem></N.GlassNavigationMenu>,
    popover: () => <P.GlassPopover><P.GlassPopoverTrigger>Pop</P.GlassPopoverTrigger><P.GlassPopoverContent>Words</P.GlassPopoverContent></P.GlassPopover>,
  }
  if (q.get('h') === 'page') return <Page tall={false}><div className="w-full">{inner[kind]()}</div></Page>
  return <Page tall={false}><D.GlassDialog open={open} onOpenChange={setOpen}><D.GlassDialogTrigger>Host</D.GlassDialogTrigger><D.GlassDialogContent data-t="host" className="h-[36rem]! w-[40rem]! max-w-none!"><D.GlassDialogTitle>Outer</D.GlassDialogTitle>{inner[kind]()}</D.GlassDialogContent></D.GlassDialog></Page>
}
