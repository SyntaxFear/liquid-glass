import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
export const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><path fill="#f3c9a5" d="M0 0h600v400H0z"/><circle cx="300" cy="200" r="120" fill="#2b7a99"/><path d="M260 160h80v80h-80z" fill="#fff"/><path d="M40 40h60v60H40zM500 300h60v60h-60z" fill="#e4573d"/></svg>')}`
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const log = (...v: any[]) => void w.log.push(v)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const data = (f: HTMLFormElement | null) => (f ? [...new FormData(f)].map((x) => x.join('=')).join('&') : 'none')
const rows = ['A', 'B', 'C'].map((label) => ({ label, seats: [1, 2, 3, 4].map((n) => `${label}${n}`) }))
/* seats */
export function SeatSend() {
  const form = useRef<HTMLFormElement>(null); const [v, setV] = useState<string[]>([])
  return <form ref={form} onSubmit={(e) => { e.preventDefault(); log('sent', data(e.currentTarget)) }}><GlassSeatPicker aria-label="Seats" name="seat" rows={rows} max={2} value={v} onValueChange={(n) => { flushSync(() => setV(n)); log('v', n.join(), data(form.current), document.activeElement?.getAttribute('aria-label')); if (n.length === 2) form.current!.requestSubmit() }} /></form>
}
export function SeatPop() {
  const [open, setOpen] = useState(false); const [v, setV] = useState<string[]>([]); const [hold, setHold] = useState(false)
  return <><p data-v="">{v.join()}</p><GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Seats</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Pick two</GlassPopoverTitle><GlassSeatPicker aria-label="Seats" rows={rows} max={2} value={v} onValueChange={(n) => { setV(n); if (n.length === 2) { setOpen(false); setHold(true) } }} /></GlassPopoverContent></GlassPopover><GlassDialog open={hold} onOpenChange={setHold}><GlassDialogContent><GlassDialogTitle>Held for you</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Fine</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></>
}
export function SeatForm() {
  return <GlassForm className="max-w-md" onSubmit={async (v: any) => { log('form', JSON.stringify(v)); await wait(100); return { seat: 'Those are gone.' } }}><GlassField name="seat"><GlassFieldLabel>Seats</GlassFieldLabel><GlassSeatPicker rows={rows} max={2} defaultValue={['A1']} /><GlassFieldError>Pick one.</GlassFieldError></GlassField><div className="flex gap-3"><GlassFormMessage sent="Sent" /><GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit></div></GlassForm>
}
/* keypad */
export function PadSend() {
  const form = useRef<HTMLFormElement>(null)
  return <form ref={form} onSubmit={(e) => { e.preventDefault(); log('sent', data(e.currentTarget)); e.currentTarget.reset() }}><GlassNumberKeypad name="pin" required maxLength={4} onValueChange={(v) => log('v', v, data(form.current))} onComplete={(v) => { log('done', v); form.current!.requestSubmit() }} /></form>
}
export function PadUsage() {
  const [pin, setPin] = useState(''); const [n, setN] = useState(0)
  const unlock = (v: string) => { log('unlock', v); setN((x) => x + 1); if (v !== '2580') setPin('') }
  return <div className="grid w-72 gap-4"><p data-n="">{n}</p><GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} onComplete={unlock} /><GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} /></div>
}
export function PadDialog() {
  const [open, setOpen] = useState(false); const [ok, setOk] = useState(false); const [pin, setPin] = useState('')
  return <><p data-ok="">{String(ok)}</p><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Unlock</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>PIN</GlassDialogTitle><GlassOtpInput aria-label="PIN" length={4} value={pin} onValueChange={setPin} /><GlassNumberKeypad className="w-full" value={pin} onValueChange={setPin} maxLength={4} onComplete={() => { setOk(true); setOpen(false); setPin('') }} corner={<GlassPopover><GlassPopoverTrigger size="sm">Help</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>It is 2580</GlassPopoverTitle></GlassPopoverContent></GlassPopover>} /></GlassDialogContent></GlassDialog></>
}
/* keyboard */
export function Keys() {
  const [t, setT] = useState(''); const [list, setList] = useState<string[]>([])
  return <div className="grid w-[600px] gap-3"><form onSubmit={(e) => { e.preventDefault(); log('sent', data(e.currentTarget)); flushSync(() => { setList((l) => [...l, t]); setT('') }) }}><GlassInput aria-label="Todo" name="todo" className="w-full" value={t} onValueChange={(v) => { setT(v.toUpperCase()); log('v', v) }} /></form><p data-list="">{list.join()}</p><GlassCombobox aria-label="City" className="w-full" options={['Bergen', 'Berlin', 'Lisbon'].map((l) => ({ value: l, label: l }))} onValueChange={(v: any) => log('city', v)} /><GlassOtpInput aria-label="Code" length={4} onComplete={(v) => log('code', v)} /><GlassNumberInput aria-label="Many" defaultValue={null as any} onValueChange={(v) => log('n', v)} /><GlassTextarea aria-label="Note" className="w-full" /><GlassVirtualKeyboard className="w-full" extra={['1', '2', '.']} /></div>
}
export function KeysDialog() {
  const [open, setOpen] = useState(false); const [name, setName] = useState('')
  return <><p data-name="">{name}</p><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Name</GlassDialogTrigger><GlassDialogContent className="max-w-xl!"><GlassDialogTitle>Your name</GlassDialogTitle><form onSubmit={(e) => { e.preventDefault(); setName(String(new FormData(e.currentTarget).get('n'))); setOpen(false) }}><GlassInput aria-label="Who" name="n" inputMode="none" className="w-full" /></form><GlassVirtualKeyboard size="sm" className="w-full" /></GlassDialogContent></GlassDialog></>
}
/* what is read */
const words = [['quiet', 64], ['breakfast', 41], ['garden', 33], ['view', 27], ['linen', 12]].map(([label, value]) => ({ label, value })) as any[]
const ways = [{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]
export function Read() {
  const [a, setA] = useState<number | null>(null); const [s, setS] = useState<string | null>(null)
  return <div className="w-[480px]"><p data-a="">{a === null ? 'none' : words[a].label}</p><GlassWordCloud aria-label="Words" data={words} active={a} onActiveChange={(n) => { flushSync(() => setA(n)); log('a', n) }} />{a !== null && <p>A line that comes and pushes the rest down.</p>}<p data-s="">{String(s)}</p><GlassFlowDiagram aria-label="Order" data={ways} active={s} onActiveChange={(n) => { flushSync(() => setS(n)); log('s', n) }} /></div>
}
export function ReadIn() {
  return <GlassDialog><GlassDialogTrigger>Look</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Look</GlassDialogTitle><GlassWordCloud aria-label="Words" height={200} data={words} onActiveChange={(n) => log('a', n)} /><GlassMagnifier className="aspect-[3/2]"><img src={pic} alt="A disc" /></GlassMagnifier></GlassDialogContent></GlassDialog>
}
/* footer */
export function Foot() {
  return <><main className="h-40" /><GlassFooter variant="glass"><GlassFooterBrand href="#top">Wayfare</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Trips" onOpenChange={(o) => log('open', o)}><GlassFooterLink href="#a">Svaneti</GlassFooterLink><GlassFooterLink asChild><button type="button" onClick={() => log('cookies')}>Cookies</button></GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026<GlassFooterActions><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="sm">Language</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => log('ka')}>Georgian</GlassMenuItem><GlassMenuItem>English</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDialog><GlassDialogTrigger asChild><GlassSoftButton size="sm">Write us</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Write</GlassDialogTitle><GlassInput aria-label="Words" /></GlassDialogContent></GlassDialog></GlassFooterActions></GlassFooterEnd></GlassFooter></>
}
/* follow in a popover, a form */
export function FollowPop() {
  const [open, setOpen] = useState(false); const form = useRef<HTMLFormElement>(null)
  return <form ref={form} onSubmit={(e) => { e.preventDefault(); log('sent') }}><GlassPanel className="p-4"><GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Ana</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Ana</GlassPopoverTitle><GlassFollowButton variant="soft" aria-label="Follow Ana" onPressedChange={(n) => { log('f', n); setOpen(false) }} /></GlassPopoverContent></GlassPopover><GlassFollowButton variant="soft" aria-label="Follow Bo" onPressedChange={(n, d: any) => { log('b', n); if (n) d.cancel(); form.current!.requestSubmit() }} /></GlassPanel></form>
}
export function Prog() {
  const box = <div className="relative"><div data-box="" className="h-40 overflow-y-auto"><article>{Array.from({ length: 12 }, (_, i) => <p key={i} className="py-2">Line {i}</p>)}</article><div className="h-60">After</div></div><GlassScrollProgress from="article" className="absolute" /></div>
  return <><GlassScrollProgress /><GlassDialog><GlassDialogTrigger>Terms</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle>{box}</GlassDialogContent></GlassDialog><div className="h-[2000px]" /></>
}
