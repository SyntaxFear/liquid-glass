import { useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...v: any[]) => void w.log.push(v)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const Page = ({ action, sync }: { action: (finish: () => void) => ReactNode; sync?: boolean }) => {
  const [done, setDone] = useState<string[]>(['a'])
  const fin = () => setDone((x) => [...new Set([...x, 'b'])])
  return <main className="flex min-h-[1400px] flex-col items-start gap-4 p-4"><GlassOnboardingChecklist title="Get started" value={done} onValueChange={setDone} steps={[{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Bring your friends', description: 'Better with them.', action: action(() => { sync ? flushSync(fin) : fin(); say('finish') }) }, { value: 'c', label: 'Plan a trip', description: 'Two days.', action: <GlassSoftButton>New trip</GlassSoftButton> }]} /><GlassButton onClick={() => say('after')}>after</GlassButton></main>
}
export const Menu = () => <Page action={(f) => <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={f}>By mail</GlassMenuItem><GlassMenuItem onSelect={f}>By link</GlassMenuItem></GlassMenuContent></GlassMenu>} />
export const Drop = () => <Page action={(f) => <GlassDropdownMenu><GlassDropdownMenuTrigger>Invite</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={f}>By mail</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>} />
export const Pick = () => <Page action={(f) => <GlassSelect aria-label="Invite" placeholder="Invite" options={[{ value: 'm', label: 'By mail' }, { value: 'l', label: 'By link' }]} onValueChange={f} />} />
export const Day = () => <Page action={(f) => <GlassDatePicker aria-label="Invite" onValueChange={f} />} />
export const Alert = () => <Page action={(f) => <GlassDialog alert><GlassDialogTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Invite all?</GlassDialogTitle><GlassDialogDescription>They get a letter.</GlassDialogDescription><GlassSoftButton onClick={f}>Send</GlassSoftButton><GlassDialogFooter><GlassDialogClose>Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>} />
export const Hold = () => <Page action={(f) => <GlassHoldButton variant="soft" duration={400} onConfirm={async () => { await wait(300); f() }}>Invite</GlassHoldButton>} />
export const Sync = () => <Page sync action={(f) => <GlassSoftButton onClick={f}>Invite</GlassSoftButton>} />
export const Own = () => { const [o, set] = useState(false); return <Page action={(f) => <><GlassSoftButton onClick={() => set(true)}>Invite</GlassSoftButton><GlassDialog open={o} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Invite</GlassDialogTitle><GlassSoftButton onClick={() => { f(); set(false) }}>Send</GlassSoftButton></GlassDialogContent></GlassDialog></>} /> }
/** The checklist stands in a popover, all get done: it takes itself away from inside onValueChange. */
export const Away = () => {
  const [done, setDone] = useState<string[]>(['a']); const [open, setOpen] = useState(false)
  return <main className="p-4"><GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>First steps</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Setup</GlassPopoverTitle><GlassOnboardingChecklist variant="bare" title="Get started" value={done} onValueChange={(v) => { say('value', v.length); flushSync(() => setDone(v)); if (v.length === 2) setOpen(false) }} steps={[{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Friends', description: 'x', action: <GlassTooltip><GlassTooltipTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassTooltipTrigger><GlassTooltipContent>By mail</GlassTooltipContent></GlassTooltip> }]} /></GlassPopoverContent></GlassPopover></main>
}
export const Dismiss = () => { const [on, set] = useState(true); return <main className="p-4">{on ? <GlassOnboardingChecklist title="Get started" onDismiss={() => flushSync(() => set(false))} steps={[{ value: 'b', label: 'Friends', description: 'x' }]} /> : <p>gone</p>}<GlassButton>after</GlassButton></main> }

// ── Hold ──
export const HoldForm = () => {
  const form = useRef<HTMLFormElement>(null); const [on, set] = useState(true)
  return <main className="flex flex-col items-start gap-4 p-4"><form ref={form} onSubmit={(e) => { e.preventDefault(); say('sent', new FormData(e.currentTarget).get('name'), document.activeElement?.textContent?.slice(0, 5)) }}><input name="name" defaultValue="Ana" /><GlassHoldButton duration={400} resetAfter={300} successLabel="Done" onConfirm={() => { say('confirm'); form.current!.requestSubmit() }}>Submit it</GlassHoldButton></form>
    {on && <GlassHoldButton duration={400} onConfirm={() => { say('gone'); flushSync(() => set(false)) }}>Take away</GlassHoldButton>}
    <GlassPopover><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Danger</GlassPopoverTitle><GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Erase</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sure?</GlassDialogTitle><Erase /></GlassDialogContent></GlassDialog></GlassPopoverContent></GlassPopover></main>
}
const Erase = () => { const [n, set] = useState(0); return <><p>times {n}</p><GlassHoldButton variant="soft" duration={400} resetAfter={300} onConfirm={() => { say('erase'); set((x) => x + 1) }}>Hold it</GlassHoldButton><GlassSelect aria-label="Why" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /></> }
export const HoldTip = () => <main className="p-16"><GlassTooltip><GlassTooltipTrigger asChild><GlassHoldButton iconOnly icon={<b>x</b>} duration={400} resetAfter={300} onConfirm={() => say('tip')}>Hold to lock</GlassHoldButton></GlassTooltipTrigger><GlassTooltipContent>Hold to lock</GlassTooltipContent></GlassTooltip></main>

// ── Result ──
export const Result = () => {
  const [kind, set] = useState<'form' | 'pending' | 'done' | 'error'>('form')
  return <main className="p-4"><GlassDialog><GlassDialogTrigger>Pay</GlassDialogTrigger><GlassDialogContent>{kind === 'form' ? <><GlassDialogTitle>Pay 4</GlassDialogTitle><GlassSoftButton onClick={() => { flushSync(() => set('pending')); say('active', document.activeElement?.tagName, document.activeElement?.textContent) ; setTimeout(() => set('error'), 700) }}>Pay now</GlassSoftButton></> : <GlassResultPage autoFocus size="md" kind={kind} title={kind === 'pending' ? 'Waiting' : kind === 'done' ? 'Paid' : 'Refused'} actions={kind === 'pending' ? undefined : <><GlassMenu><GlassMenuTrigger asChild><GlassResultPageAction>Try again</GlassResultPageAction></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => { set('pending'); setTimeout(() => set('done'), 700) }}>Other card</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDialogClose>Close it</GlassDialogClose></>}>Words</GlassResultPage>}</GlassDialogContent></GlassDialog></main>
}
export const ResultAlone = () => {
  const [kind, set] = useState<'pending' | 'done' | 'error'>('error')
  return <main className="p-4"><GlassResultPage kind={kind} title={kind} actions={kind === 'pending' ? undefined : <GlassDialog><GlassDialogTrigger asChild><GlassResultPageAction>Change card</GlassResultPageAction></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Card</GlassDialogTitle><GlassDialogClose onClick={() => { set('pending'); setTimeout(() => set('done'), 800) }}>Pay</GlassDialogClose></GlassDialogContent></GlassDialog>} /></main>
}

// ── Ticket ──
export const Tickets = () => {
  const [st, set] = useState<any>('valid')
  return <main className="max-w-lg p-4"><GlassTicket title="Night" description="Hall" code="https://a.example/1" number="N-1" status={st} details={[{ label: 'Seat', value: <GlassTooltip><GlassTooltipTrigger asChild><button>C 12</button></GlassTooltipTrigger><GlassTooltipContent>Third row</GlassTooltipContent></GlassTooltip> }]}><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => set('cancelled')}>Give back</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Rename</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Who</GlassDialogTitle><GlassSelect aria-label="Why" options={[{ value: 'a', label: 'One' }]} /></GlassDialogContent></GlassDialog></GlassTicket></main>
}
