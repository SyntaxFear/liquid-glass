import { useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetClose, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
const say = (...a: any[]) => { ((window as any).heard ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' ')) }
const tabs = ['Home', 'Search', 'Me'].map((l) => ({ value: l, label: l, icon: <b>{l[0]}</b> }))
const lines = (n: number) => Array.from({ length: n }, (_, i) => <p key={i} className="px-4 py-2 text-sm">Line {i + 1} of a page that goes on for a while.</p>)
function App({ children }: { children: ReactNode }) {
  return (
    <div className="-m-4 min-h-screen pb-28">
      <header className="sticky top-0 z-20 flex h-14 items-center bg-white/90 px-4 font-semibold dark:bg-black/90">My app</header>
      {lines(6)}<div className="grid gap-4 px-4 py-2" data-k="it">{children}</div>{lines(20)}
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center"><GlassTabBar items={tabs as any} aria-label="App" onValueChange={(v: any) => say('tab', v)} /></div>
    </div>
  )
}
const wait = (ms: number, bad?: boolean) => new Promise<void>((y, n) => setTimeout(() => (bad ? n(new Error('no')) : y()), ms))
function InSheet({ children, foot }: { children: ReactNode; foot?: boolean }) { return <App><GlassSheet onOpenChange={(o) => say('sheet', o)}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetDescription>What it is.</GlassSheetDescription><GlassSheetBody>{children}</GlassSheetBody>{foot && <GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose variant="solid">Save</GlassSheetClose></GlassSheetFooter>}</GlassSheetContent></GlassSheet></App> }
function InDialog({ children }: { children: ReactNode }) { return <App><GlassDialog onOpenChange={(o) => say('dialog', o)}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><div data-k="in" className="-mx-[22px] min-h-0 flex-1 overflow-y-auto overscroll-contain px-[22px]">{children}</div><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></App> }
function InPop({ children }: { children: ReactNode }) { return <App><div><GlassPopover onOpenChange={(o) => say('pop', o)}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent aria-label="Pop"><div data-k="in">{children}</div></GlassPopoverContent></GlassPopover></div></App> }

function Pin() { const [v, set] = useState(''); return <div className="grid justify-items-center gap-4"><GlassOtpInput aria-label="PIN" length={4} mask value={v} onValueChange={set} invalid={v.length === 4 && v !== '2580'} /><GlassNumberKeypad value={v} onValueChange={(x) => { set(x); say('v', x) }} maxLength={4} onComplete={(x) => { say('done', x); if (x !== '2580') setTimeout(() => set(''), 600) }} corner={<button className="size-12 text-sm">Face</button>} /></div> }
export const PinPage = () => <App><Pin /></App>
export const PinSheet = () => <InSheet><Pin /></InSheet>
export const PinDialog = () => <InDialog><Pin /></InDialog>
function Amount() { const [v, set] = useState('24.5'); return <div className="grid gap-4"><output data-k="amount" className="text-center text-4xl">{v || '0'}</output><GlassNumberKeypad type="decimal" maxLength={5} value={v} onValueChange={(x) => { set(x); say('v', x) }} className="w-full" /><GlassButton size="lg" material="tinted" className="w-full bg-[#0088ff] text-white" onClick={() => wait(900)}>Send</GlassButton></div> }
export const AmountSheet = () => <InSheet><Amount /></InSheet>
function Calc() { return <GlassCalculator className="w-full" onValueChange={(v) => say('v', v)} onResult={(v, s) => say('r', v, s)} /> }
export const CalcPage = () => <App><Calc /></App>
export const CalcSheet = () => <InSheet foot><Calc /></InSheet>
export const CalcDialog = () => <InDialog><Calc /></InDialog>
export const CalcPop = () => <InPop><GlassCalculator size="sm" className="w-full" onValueChange={(v) => say('v', v)} onResult={(v, s) => say('r', v, s)} /></InPop>
let n = 0
function Hold({ v }: { v: 'glass' | 'soft' }) { const [out, setOut] = useState(''); return <div className="grid justify-items-start gap-4">
  <GlassHoldButton variant={v} pendingLabel="Deleting" successLabel="Deleted" errorLabel="Not deleted" resetAfter={1500} onConfirm={async () => { say('confirm'); await wait(700, n++ % 2 === 0); setOut('gone') }}>Hold to delete</GlassHoldButton>
  <GlassHoldButton variant={v} className="w-full" tone="blue" duration={800} onConfirm={() => say('approve')}>Hold to approve</GlassHoldButton><output>{out}</output></div> }
export const HoldPage = () => <App><Hold v="glass" /></App>
export const HoldSheet = () => <InSheet foot><Hold v="soft" /></InSheet>
export const HoldDialog = () => <InDialog><Hold v="soft" /></InDialog>
export const HoldPop = () => <InPop><Hold v="soft" /></InPop>
export const HoldAnd = () => { const [items, set] = useState(['Rug', 'Lamp', 'Vase']); return <App>{items.map((x) => <GlassSheet key={x}><GlassSheetTrigger>{x}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>{x}</GlassSheetTitle><GlassHoldButton variant="soft" className="w-full" onConfirm={() => { say('del', x); set((a) => a.filter((y) => y !== x)) }}>{`Hold to delete ${x}`}</GlassHoldButton></GlassSheetContent></GlassSheet>)}</App> }
function Stick() { const [d, setD] = useState({ x: 0, y: 0 }); return <div className="grid justify-items-center gap-4"><output data-k="at">{d.x.toFixed(2)},{d.y.toFixed(2)}</output><GlassJoystick label="Move" size="lg" onValueChange={(v) => { setD(v); say('j', v.x.toFixed(2), v.y.toFixed(2)) }} /></div> }
export const StickPage = () => <App><Stick /></App>
export const StickSheet = () => <InSheet foot><Stick /></InSheet>
export const StickDialog = () => <InDialog><Stick /></InDialog>
export const StickPop = () => <InPop><Stick /></InPop>
export const Two = () => <div className="fixed inset-x-0 bottom-6 flex justify-between px-4"><GlassJoystick label="L" axis="y" onValueChange={(v) => say('L', v.x.toFixed(1), v.y.toFixed(1))} /><GlassJoystick label="R" onValueChange={(v) => say('R', v.x.toFixed(1), v.y.toFixed(1))} /></div>
export const Form = () => <App><form onSubmit={(e) => { e.preventDefault(); say('sent', [...new FormData(e.currentTarget)]) }} className="grid gap-4"><GlassInput name="who" aria-label="Who" /><GlassNumberKeypad name="pin" required maxLength={4} /><GlassButton type="submit">Send</GlassButton></form></App>
