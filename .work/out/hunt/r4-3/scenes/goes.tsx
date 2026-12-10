import { useState } from 'react'
import { Page } from './parts'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as P from '@/components/liquid-glass/glass-popover'
import * as M from '@/components/liquid-glass/glass-menu'
import * as DM from '@/components/liquid-glass/glass-dropdown-menu'
import * as T from '@/components/liquid-glass/glass-tooltip'
import * as H from '@/components/liquid-glass/glass-hover-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
const q = new URLSearchParams(location.search), w = window as any, log = (w.__log = [] as string[])
const L = (n: string) => (o: any) => void log.push(n + ' ' + (typeof o === 'object' ? o?.open : o))
const cities = ['Tbilisi', 'Batumi', 'Kutaisi'].map((c) => ({ value: c, label: c }))
export default function Scene() {
  const kind = q.get('i')!, host = q.get('h') ?? 'dialog', refuse = q.get('r') === '1'
  const [open, setOpen] = useState(false), [n, setN] = useState(0), [mine, setMine] = useState(false)
  w.setOuter = (o: boolean) => setOpen(o); w.tick = () => setN((x) => x + 1)
  const mineP = { open: mine, onOpenChange: (o: boolean) => { log.push('in ' + o); setMine(o) } }
  const inner: Record<string, () => React.ReactNode> = {
    dialog: () => <D.GlassDialog onOpenChange={L('in')}><D.GlassDialogTrigger>Go</D.GlassDialogTrigger><D.GlassDialogContent data-t="in"><D.GlassDialogTitle>Inner</D.GlassDialogTitle><GlassSoftButton onClick={() => setOpen(false)}>All</GlassSoftButton></D.GlassDialogContent></D.GlassDialog>,
    cdialog: () => <><GlassSoftButton onClick={() => setMine(true)}>Go</GlassSoftButton><D.GlassDialog {...mineP}><D.GlassDialogContent data-t="in"><D.GlassDialogTitle>Inner</D.GlassDialogTitle></D.GlassDialogContent></D.GlassDialog></>,
    popover: () => <P.GlassPopover onOpenChange={L('in')}><P.GlassPopoverTrigger>Go</P.GlassPopoverTrigger><P.GlassPopoverContent data-t="in"><P.GlassPopoverTitle>Inner</P.GlassPopoverTitle></P.GlassPopoverContent></P.GlassPopover>,
    menu: () => <M.GlassMenu onOpenChange={L('in')}><M.GlassMenuTrigger>Go</M.GlassMenuTrigger><M.GlassMenuContent data-t="in"><M.GlassMenuItem>Inner</M.GlassMenuItem></M.GlassMenuContent></M.GlassMenu>,
    dropdown: () => <DM.GlassDropdownMenu onOpenChange={L('in')}><DM.GlassDropdownMenuTrigger>Go</DM.GlassDropdownMenuTrigger><DM.GlassDropdownMenuContent data-t="in"><DM.GlassDropdownMenuItem>Inner</DM.GlassDropdownMenuItem></DM.GlassDropdownMenuContent></DM.GlassDropdownMenu>,
    select: () => <GlassSelect label="City" placeholder="Go" options={cities} onValueChange={L('value')} />,
    combobox: () => <GlassCombobox aria-label="Go" options={cities} onValueChange={L('value')} />,
    date: () => <GlassDatePicker aria-label="Day" onOpenChange={L('in')} />,
    time: () => <GlassTimePicker aria-label="Time" onOpenChange={L('in')} />,
    phone: () => <GlassPhoneInput aria-label="Phone" />,
    popconfirm: () => <GlassPopconfirm title="Inner" onOpenChange={L('in')}>Go</GlassPopconfirm>,
    emoji: () => <GlassEmojiPicker onOpenChange={L('in')} onSelect={L('emoji')} />,
    color: () => <GlassColorPicker label="Go" onOpenChange={L('in')} />,
    window: () => <><GlassSoftButton onClick={() => setMine(true)}>Go</GlassSoftButton><GlassFloatingWindow {...mineP} title="Inner"><p>x</p></GlassFloatingWindow></>,
  }
  const change = (o: boolean, d: any) => { log.push('out ' + o); if (refuse && !o) return q.get('r2') ? d.cancel() : undefined; setOpen(o) }
  const o = { open, onOpenChange: change } as any
  const hosts: Record<string, () => React.ReactNode> = {
    dialog: () => <D.GlassDialog {...o}><D.GlassDialogTrigger>Host</D.GlassDialogTrigger><D.GlassDialogContent data-t="host"><D.GlassDialogTitle>Outer {n}</D.GlassDialogTitle>{inner[kind]()}<D.GlassDialogClose>Shut host</D.GlassDialogClose></D.GlassDialogContent></D.GlassDialog>,
    sheet: () => <S.GlassSheet {...o}><S.GlassSheetTrigger>Host</S.GlassSheetTrigger><S.GlassSheetContent data-t="host"><S.GlassSheetTitle>Outer {n}</S.GlassSheetTitle>{inner[kind]()}</S.GlassSheetContent></S.GlassSheet>,
    popover: () => <P.GlassPopover {...o}><P.GlassPopoverTrigger>Host</P.GlassPopoverTrigger><P.GlassPopoverContent data-t="host"><P.GlassPopoverTitle>Outer {n}</P.GlassPopoverTitle>{inner[kind]()}</P.GlassPopoverContent></P.GlassPopover>,
  }
  return <Page tall={false}>{hosts[host]()}</Page>
}
