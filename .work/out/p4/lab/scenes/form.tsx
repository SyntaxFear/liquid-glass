import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as P from '@/components/liquid-glass/glass-popover'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
const q = new URLSearchParams(location.search), w = window as any, log = (w.__log = [] as string[])
const names = ['Full name', 'Company', 'Street', 'City', 'Postcode', 'Country', 'Phone', 'Email', 'Notes']
const Fields = ({ n = 9 }) => <>{names.slice(0, n).map((x, i) => <GlassField key={x} name={x}><GlassFieldLabel>{x}</GlassFieldLabel><GlassInput required={i === 0 || i === n - 1} aria-label={x} className="w-full" /><GlassFieldError>Enter one.</GlassFieldError></GlassField>)}</>
const kind = q.get('i')!, host = q.get('h')!, n = Number(q.get('n') ?? 9)
const Form = ({ children }: any) => kind === 'glass' ? <GlassForm onSubmit={(v: any) => { log.push('sent ' + v[names[0]]); w.shut() }}>{children}</GlassForm> : <form method="dialog" className="flex flex-col gap-4" onSubmit={(e) => log.push('sent ' + new FormData(e.currentTarget).get(names[0]))}>{children}</form>
export default function Scene() {
  const [open, setOpen] = useState(false); w.shut = () => setOpen(false)
  const o = { open, onOpenChange: (x: boolean, d: any) => { log.push(`open ${x} ${d.reason} ${d.returnValue ?? ''}`); setOpen(x) } }
  const long = <><div className={`-mx-[22px] flex min-h-0 flex-col gap-5 overflow-y-auto px-[22px] ${NO_BARS}`}><Fields n={n} /></div><GlassScrollBar /></>
  if (host === 'sheet') return <S.GlassSheet {...o} side={(q.get('side') ?? 'bottom') as any}><S.GlassSheetTrigger>Host</S.GlassSheetTrigger><S.GlassSheetContent><S.GlassSheetTitle>New address</S.GlassSheetTitle><Form><S.GlassSheetBody className="flex flex-col gap-5"><Fields n={n} /></S.GlassSheetBody><S.GlassSheetFooter><S.GlassSheetClose>Cancel</S.GlassSheetClose><S.GlassSheetClose type="submit" value="saved" variant="solid">Save</S.GlassSheetClose></S.GlassSheetFooter></Form></S.GlassSheetContent></S.GlassSheet>
  if (host === 'popover') return <P.GlassPopover {...o}><P.GlassPopoverTrigger>Host</P.GlassPopoverTrigger><P.GlassPopoverContent over="edge"><P.GlassPopoverTitle>New address</P.GlassPopoverTitle><Form><Fields n={n} /><div className="flex gap-2"><P.GlassPopoverClose>Cancel</P.GlassPopoverClose><P.GlassPopoverClose type="submit" value="saved" variant="solid">Save</P.GlassPopoverClose></div></Form></P.GlassPopoverContent></P.GlassPopover>
  if (host === 'window') return <><GlassSoftButton onClick={() => setOpen(true)}>Host</GlassSoftButton><GlassFloatingWindow title="New address" open={open} onOpenChange={setOpen}><div className="p-4"><Form><Fields n={n} /><GlassSoftButton type="submit">Save</GlassSoftButton></Form></div></GlassFloatingWindow></>
  return <D.GlassDialog {...o} alert={(host === 'alert') as any}><D.GlassDialogTrigger>Host</D.GlassDialogTrigger><D.GlassDialogContent><D.GlassDialogTitle>New address</D.GlassDialogTitle><Form>{long}<D.GlassDialogFooter><D.GlassDialogClose>Cancel</D.GlassDialogClose><D.GlassDialogClose type="submit" value="saved" variant="solid">Save</D.GlassDialogClose></D.GlassDialogFooter></Form></D.GlassDialogContent></D.GlassDialog>
}
