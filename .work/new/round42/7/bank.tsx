import { useEffect, useRef, useState } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetBody, GlassSheetFooter } from '@/components/liquid-glass/glass-sheet'
import { GlassTable, GlassTableBody, GlassTableRow, GlassTableCell } from '@/components/liquid-glass/glass-table'
const w = window as any
const say = (s: string) => (w.said ??= []).push(s)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export function Lock() {
  const [pin, setPin] = useState(''), [busy, setBusy] = useState(false), [state, setState] = useState('')
  const unlock = async (v: string) => { say('unlock ' + v); setBusy(true); await wait(500); setBusy(false); if (v === '1234') setState('open'); else { setState('Wrong'); setPin('') } }
  w.pin = pin; w.lock = state
  return <div className="mx-auto flex max-w-sm flex-col items-center gap-4 pt-6"><h1 className="text-xl font-semibold">Enter your PIN</h1>
    <GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} onComplete={unlock} disabled={busy} /><p role="status">{state}</p>
    <GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} disabled={busy} corner={<GlassSoftButton variant="bare" onClick={() => say('forgot')}>Forgot?</GlassSoftButton>} /></div>
}
export function Send() {
  const [sent, setSent] = useState<any[]>([]), [amount, setAmount] = useState(''), [from, setFrom] = useState<string | null>(null), [to, setTo] = useState<string | null>(null), [rows, setRows] = useState<string[] | null>(null), [open, setOpen] = useState(false)
  const n = useRef(0)
  useEffect(() => { if (!from) return; setRows(null); const k = ++n.current; const t = setTimeout(() => k === n.current && setRows([`${from} salary`, `${from} rent`]), 500); return () => clearTimeout(t) }, [from, to])
  w.bank = { sent, amount, from, to }; w.setFrom = setFrom
  return <div className="mx-auto flex max-w-2xl flex-col gap-5">
    <div className="flex flex-wrap items-end gap-3">
      <GlassField><GlassFieldLabel>From</GlassFieldLabel><GlassMonthPicker value={from} onValueChange={setFrom} min="2025-03" today="2026-10-16" max={to ?? undefined} /></GlassField>
      <GlassField><GlassFieldLabel>To</GlassFieldLabel><GlassMonthPicker value={to} onValueChange={setTo} min={from ?? '2025-03'} today="2026-10-16" /></GlassField>
    </div>
    <GlassTable><GlassTableBody>{(rows ?? ['…']).map((r) => <GlassTableRow key={r}><GlassTableCell>{r}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Send money</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Send money</GlassSheetTitle><GlassSheetBody>
      <form id="pay" className="flex flex-col gap-4" onSubmit={async (e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); await wait(300); setSent((s) => [...s, d]); setOpen(false); setAmount('') }}>
        <GlassField name="who"><GlassFieldLabel>To whom</GlassFieldLabel><GlassInput required /><GlassFieldError match="valueMissing">Say to whom.</GlassFieldError></GlassField>
        <GlassField name="month"><GlassFieldLabel>For the month</GlassFieldLabel><GlassMonthPicker required min="2026-10" today="2026-10-16" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
        <output className="text-center text-4xl font-semibold">{amount || '0'} €</output>
        <GlassField name="amount"><GlassFieldLabel>Amount</GlassFieldLabel><GlassNumberKeypad type="decimal" required maxLength={5} value={amount} onValueChange={setAmount} className="mx-auto w-full" size="sm" /><GlassFieldError match="valueMissing">Write an amount.</GlassFieldError></GlassField>
      </form></GlassSheetBody><GlassSheetFooter><GlassButton type="submit" form="pay">Send</GlassButton></GlassSheetFooter></GlassSheetContent></GlassSheet>
  </div>
}
export function Beside() { const [t, set] = useState(''); w.t = t; return <div className="space-y-4"><GlassField><GlassFieldLabel>Phone</GlassFieldLabel><GlassInput value={t} onChange={(e: any) => set(e.target.value)} /></GlassField><GlassNumberKeypad type="phone" letters value={t} onValueChange={set} maxLength={9} /><GlassNumberKeypad type="decimal" places={0} className="h-96 w-full" locale="ar-EG" defaultValue="7" /></div> }
