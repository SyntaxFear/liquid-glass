import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const L = ((window as any).log = (window as any).log ?? ([] as any[]))
export function Lock() {
  const [pin, setPin] = useState(''); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState('Locked')
  const check = async (v: string) => { L.push(v); setBusy(true); await wait(); setBusy(false); if (v === '1234') { setMsg('Open') } else { setMsg('Wrong'); setPin('') } }
  return <div className="grid w-72 gap-4"><p id="msg">{msg}</p><GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} /><GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} disabled={busy} onComplete={check} corner={<button type="button" onClick={() => setPin('')}>Clear</button>} /></div>
}
export function Tip() {
  const [a, setA] = useState(''); const [bill] = useState(48)
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2"><GlassToaster /><GlassCard className="p-4"><output id="out">{a || '0'}</output><div className="flex gap-2">{[10, 15, 20].map((p) => <GlassButton size="sm" key={p} onClick={() => setA(String((bill * p) / 100))}>{p}%</GlassButton>)}</div><GlassNumberKeypad type="decimal" maxLength={4} value={a} onValueChange={setA} className="mt-3 w-full" /><GlassButton id="pay" disabled={!Number(a)} onClick={async () => { await wait(); toast(`Paid ${Number(a)}`); L.push(Number(a)); setA('') }}>Pay</GlassButton></GlassCard>
    <GlassSheet><GlassSheetTrigger asChild><GlassButton>Dial</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Call</GlassSheetTitle><Dial /></GlassSheetContent></GlassSheet></div>
}
function Dial() { const [n, setN] = useState(''); return <div className="grid justify-items-center gap-3"><output id="num" className="h-9">{n}</output><GlassNumberKeypad size="lg" type="phone" letters value={n} onValueChange={setN} /></div> }
export const PinForm = () => <GlassForm className="grid w-80 gap-3" onSubmit={async (v: any) => { await wait(); L.push(JSON.stringify(v?.pin ?? Object.fromEntries(new FormData(document.querySelector('form')!)))) }}><GlassField name="pin"><GlassFieldLabel>New PIN</GlassFieldLabel><GlassNumberKeypad maxLength={4} required /><GlassFieldError match="valueMissing">Choose a PIN.</GlassFieldError></GlassField><GlassFormMessage sent="Saved" /><GlassButton type="submit">Save</GlassButton></GlassForm>
export function Budget() {
  const [v, setV] = useState<number | null>(100); const [rows, setRows] = useState<string[]>([])
  return <div className="flex flex-col items-start gap-4"><GlassNumberInput aria-label="Amount" value={v} onValueChange={setV} /><GlassCalculator value={v} onValueChange={setV} onResult={(n, s) => setRows((r) => [...r, `${s} = ${n}`])} /><ol id="tape">{rows.map((r, i) => <li key={i}>{r}</li>)}</ol>
    <GlassDialog><GlassDialogTrigger asChild><GlassButton>Work out</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sum</GlassDialogTitle><GlassCalculator id="dc" className="w-full" locale="de" onResult={async (n) => { await wait(); setV(n) }} /></GlassDialogContent></GlassDialog></div>
}
export function Kiosk() {
  const [q, setQ] = useState(''); const [sent, setSent] = useState('')
  return <div className="grid w-full max-w-160 gap-4 pb-80"><GlassForm className="grid gap-3" onSubmit={async () => { await wait(); setSent('ok') }}>
    <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput inputMode="none" required className="w-full" /></GlassField><GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea inputMode="none" className="w-full" /></GlassField>
    <GlassInput aria-label="Search" value={q} onValueChange={(v: string) => setQ(v.toUpperCase())} inputMode="none" /><GlassNumberInput aria-label="Guests" name="guests" defaultValue={2} /><p id="sent">{sent}</p><GlassButton type="submit">Check in</GlassButton></GlassForm>
    <GlassVirtualKeyboard id="kb" size="sm" className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" /></div>
}
const ACTIONS = ['Search', 'Save', 'New note']
export function Keys() {
  const [b, setB] = useState<Record<string, string>>({ Search: 'mod+k', Save: 'mod+s', 'New note': '' }); const [n, setN] = useState(0)
  useShortcut(b.Search, () => { L.push('search'); setN((x) => x + 1) }); useShortcut(b.Save, () => { L.push('save') })
  const save = async (a: string, k: string) => { L.push(`${a}:${k}`); await wait(); setB((w) => ({ ...w, [a]: k })) }
  return <div><p id="n">{n}</p><GlassDialog><GlassDialogTrigger asChild><GlassButton>Shortcuts</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Shortcuts</GlassDialogTitle><div className="grid gap-3">{ACTIONS.map((a) => <div key={a} className="flex items-center justify-between gap-3"><span>{a}</span><GlassShortcutRecorder aria-label={a} className="w-52" value={b[a]} onValueChange={(k) => save(a, k)} onRecordingChange={(r) => L.push(r)} refuse={(k) => { const o = ACTIONS.find((x) => x !== a && b[x] === k); return o ? `Used by ${o}` : null }} /></div>)}<GlassButton onClick={() => setB({ Search: 'mod+k', Save: 'mod+s', 'New note': '' })}>Reset</GlassButton></div></GlassDialogContent></GlassDialog></div>
}
export const KeyForm = () => <GlassForm className="grid w-80 gap-3" onSubmit={async () => { L.push(JSON.stringify(Object.fromEntries(new FormData(document.querySelector('form')!)))); await wait() }}><GlassField name="k"><GlassFieldLabel>Push to talk</GlassFieldLabel><GlassShortcutRecorder bare required className="w-full" /><GlassFieldError match="valueMissing">Record one.</GlassFieldError></GlassField><GlassButton type="submit">Save</GlassButton></GlassForm>
