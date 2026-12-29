import { useState } from 'react'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export const Office = () => {
  const [rows, setRows] = useState([{ id: 1, what: 'Drawings', sum: 1290 }, { id: 2, what: 'Two site visits', sum: 340.5 }]), [sum, setSum] = useState<number | null>(120), [tape, setTape] = useState<string[]>([]), [open, setOpen] = useState(false), [kept, setKept] = useState<number | null>(0)
  const total = rows.reduce((a, r) => a + r.sum, 0)
  return <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 pb-24">
    <GlassPageHeader title="Invoice 48" description="For the boat house." actions={<GlassUserMenu size="lg" variant="plain" user={{ name: 'Inès Moreau', email: 'ines@example.com' }}><GlassMenuItem>Settings</GlassMenuItem></GlassUserMenu>} />
    <GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>What</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{rows.map((r) => <GlassTableRow key={r.id}><GlassTableCell>{r.what}</GlassTableCell><GlassTableCell numeric>{r.sum.toFixed(2)}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable><p id="total">{total.toFixed(2)}</p>
    <GlassForm id="new" className="flex flex-col gap-4" onSubmit={async (v: any) => { setRows((r) => [...r, { id: r.length + 1, what: v.what, sum: sum ?? 0 }]) }}>
      <GlassField name="what"><GlassFieldLabel>What for</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Say what for.</GlassFieldError></GlassField>
      <GlassField name="sum"><GlassFieldLabel>Amount</GlassFieldLabel><div className="flex items-center gap-2"><GlassNumberInput value={sum} onValueChange={setSum} min={0} step={0.01} className="min-w-0 flex-1" />
        <GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work out"><GlassCalculator size="sm" className="w-full" defaultValue={sum ?? 0} onResult={(n, s) => { setSum(Math.max(0, n)); setTape((t) => [...t, `${s} = ${n}`]) }} /></GlassPopoverContent></GlassPopover></div></GlassField>
      <GlassFormSubmit>Add line</GlassFormSubmit></GlassForm><ol id="tape">{tape.map((t, i) => <li key={i}>{t}</li>)}</ol>
    <GlassSheet><GlassSheetTrigger>Calculator</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Calculator</GlassSheetTitle><GlassSheetBody><GlassCalculator id="big" value={kept} onValueChange={setKept} className="w-full" /><GlassSoftButton onClick={() => setKept(total)}>Take the total</GlassSoftButton></GlassSheetBody></GlassSheetContent></GlassSheet><output id="kept">{String(kept)}</output>
  </main>
}
