// Pages that answer: confetti, transfer list, language, receipt, json, lock, apps, weather, poll, workspace
import { useEffect, useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
const log = (...a: unknown[]) => void ((window as any).log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const After = () => <GlassInput aria-label="After" />
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export const Party = () => {
  const [on, set] = useState(false), [open, go] = useState(false)
  return <main className="flex flex-col gap-4 p-6"><GlassConfetti active={on} onEnd={() => (log('end'), set(false))}><GlassButton onClick={() => (set(true), go(true))}>Pay</GlassButton></GlassConfetti><GlassDialog open={open} onOpenChange={go}><GlassDialogContent><GlassDialogTitle>Paid</GlassDialogTitle><GlassInput aria-label="Your name" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog><After /></main>
}
const things = ['Projector', 'Whiteboard', 'Microphone', 'Camera', 'Coffee', 'Tea', 'Water', 'Fruit'].map((label) => ({ value: label, label }))
export const Saving = () => {
  const [value, set] = useState<string[]>(['Tea']), [busy, wait_] = useState(false)
  return <main className="mx-auto max-w-xl p-6"><GlassToaster /><GlassTransferList aria-label="Room" options={[...things].sort((a, b) => Number(value.includes(b.value)) - Number(value.includes(a.value)))} value={value} readOnly={busy} onValueChange={async (v) => { log('to', v); set(v); wait_(true); toast('Saving'); await wait(500); wait_(false) }} /><After /></main>
}
export const Late = () => {
  const [value, set] = useState<string[]>([])
  return <main className="mx-auto max-w-xl p-6"><GlassForm onSubmit={(v) => (log('sent', v), { things: 'Tea is out.' })}><GlassField name="things"><GlassFieldLabel>Things</GlassFieldLabel><GlassTransferList options={things} value={value} filterable required onValueChange={(v) => { log('to', v); setTimeout(() => set(v), 120) }} /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField><GlassField name="after"><GlassFieldLabel>After</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassFormMessage /><GlassFormSubmit>Send</GlassFormSubmit><GlassButton type="reset">Reset</GlassButton></GlassForm></main>
}
export const Languages = () => {
  const [lang, set] = useState('en')
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  return <div key={lang}><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarActions><GlassLanguageSwitcher variant="plain" languages={['en', 'de', 'ar', 'ka']} value={lang} onValueChange={(v) => (log('to', v), set(v))} /></GlassNavbarActions></GlassNavbar><main className="p-6"><After /></main></div>
}
export const Json = () => {
  const [open, set] = useState<string[]>([]), [n, more] = useState(0)
  useEffect(() => { const t = setInterval(() => more((x) => x + 1), 400); return () => clearInterval(t) }, [])
  return <main className="mx-auto max-w-xl p-6"><p>{n}</p><GlassJsonViewer title="live.json" search="Find" expanded={open} onExpandedChange={(v) => (log('to', v), set(v), history.replaceState(null, '', `#${v.join(',')}`))} data={{ n, customer: { name: 'Ana', address: { city: 'Tbilisi' } }, items: [{ sku: 'LAMP' }, { sku: 'RUG' }] }} /><After /></main>
}
/** What an app does after ten idle minutes, whatever is open. */
const useLock = () => { const [locked, set] = useState(false); useEffect(() => { (window as any).lock = () => set(true) }, []); return [locked, (v: boolean) => (log('locked', v), set(v))] as const }
const Body = () => <><GlassInput aria-label="Draft" className="w-full" /><GlassSelect label="Size" options={['S', 'M', 'L'].map((v) => ({ value: v, label: v }))} defaultValue="S" /></>
export const LockDialog = () => { const [locked, set] = useLock(); return <main className="p-6"><GlassToaster /><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Write</GlassDialogTitle><Body /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog><After /><GlassLockScreen locked={locked} onLockedChange={(v) => (set(v), toast('Welcome back'))} check={(c) => c === '2468'} /></main> }
export const LockSheet = () => { const [locked, set] = useLock(); return <main className="p-6"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Write</GlassSheetTitle><GlassSheetBody><Body /></GlassSheetBody></GlassSheetContent></GlassSheet><After /><GlassLockScreen locked={locked} onLockedChange={set} /></main> }
export const LockFirst = () => { const [locked, set] = useLock(); return <><GlassLockScreen locked={locked} onLockedChange={set} check={(c) => c === '2468'} /><main className="p-6"><Body /><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Write</GlassDialogTitle><GlassInput aria-label="Letter" /></GlassDialogContent></GlassDialog><After /></main></> }
export const Apps = () => {
  const [app, set] = useState('mail'), [open, go] = useState(false)
  return <div key={app}><GlassNavbar><GlassNavbarBrand href="#">{app}</GlassNavbarBrand><GlassNavbarActions><GlassAppSwitcher variant="plain" align="end" value={app} open={open} onOpenChange={go} onValueChange={(v) => (log('to', v), set(v))} apps={['mail', 'docs', 'maps', 'notes'].map((v) => ({ value: v, label: v }))} /></GlassNavbarActions></GlassNavbar><main className="p-6"><After /></main></div>
}
const answers = [{ value: 'lake', label: 'At the lake', votes: 5 }, { value: 'park', label: 'In the park', votes: 5 }, { value: 'pier', label: 'On the pier', votes: 3 }]
export const PollSort = () => {
  const [mine, set] = useState<string | null>(null), n = (o: { value: string; votes: number }) => o.votes + Number(o.value === mine)
  return <main className="mx-auto max-w-md p-6"><GlassToaster /><GlassPoll question="Where?" options={[...answers].sort((a, b) => n(b) - n(a))} value={mine} onValueChange={(v) => (log('to', v), set(v), toast('Thanks'))} /><After /></main>
}
export const PollSend = () => {
  const [mine, set] = useState<string | null>(null), [busy, hold] = useState(false), [over, end] = useState(false)
  return <main className="mx-auto max-w-md p-6"><GlassPoll question="Where?" options={answers} value={mine} disabled={busy} ended={over} onValueChange={async (v) => { log('to', v); set(v); hold(true); await wait(300); hold(false); if (v === 'pier') end(true) }} /><After /></main>
}
export const PollForm = () => <main className="mx-auto max-w-md p-6"><GlassForm onSubmit={(v) => { log('sent', v) }}><GlassField name="where"><GlassFieldLabel>Your vote</GlassFieldLabel><GlassPoll question="Where?" options={answers} required /><GlassFieldError match="valueMissing">Please vote.</GlassFieldError></GlassField><GlassField name="days"><GlassFieldLabel>Days</GlassFieldLabel><GlassPoll multiple question="When?" options={answers} /></GlassField><GlassField name="after"><GlassFieldLabel>After</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassFormMessage sent="Thank you" /><GlassFormSubmit>Send</GlassFormSubmit><GlassButton type="reset">Reset</GlassButton></GlassForm></main>
const rooms = [{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'home', name: 'Personal', detail: 'Just you' }, { value: 'club', name: 'Rowing Club', detail: '8 members' }]
export const Space = () => {
  const [at, set] = useState('harbour'), [all, more] = useState(rooms), [open, go] = useState(false)
  return <div><GlassToaster /><GlassNavbar><GlassNavbarBrand href="#">App</GlassNavbarBrand><GlassNavbarActions><GlassWorkspaceSwitcher variant="plain" align="end" workspaces={[...all].sort((a, b) => Number(b.value === at) - Number(a.value === at))} value={at} onAdd={() => go(true)} onValueChange={async (v) => { log('to', v); await wait(500); if (v === 'club') { toast('No way in'); throw new Error('no') } set(v) }} /></GlassNavbarActions></GlassNavbar><main key={at} className="p-6"><h1>{at}</h1><After /></main><GlassDialog open={open} onOpenChange={go}><GlassDialogContent><GlassDialogTitle>New</GlassDialogTitle><GlassInput aria-label="Its name" /><GlassDialogClose onClick={() => (more([...all, { value: 'new', name: 'Newest', detail: 'Just you' }]), set('new'))}>Create</GlassDialogClose></GlassDialogContent></GlassDialog></div>
}
