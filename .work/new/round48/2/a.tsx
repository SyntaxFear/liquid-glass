import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))

/** A transfer in a sheet: how much, then the PIN, which the bank looks at; done, and the sheet shuts; opened again it begins anew. */
export function Pay() {
  const [open, setOpen] = useState(false); const [step, setStep] = useState('amount'); const [amount, setAmount] = useState(''); const [pin, setPin] = useState(''); const [state, setState] = useState<'' | 'busy' | 'wrong' | 'right'>('')
  const check = async (code: string) => { log('complete', code); setState('busy'); await wait(700); if (code === '2580') { setState('right'); await wait(500); setOpen(false); setStep('amount'); setAmount(''); setPin(''); setState('') } else { setState('wrong'); await wait(500); setPin('') } }
  return <div className="p-4"><GlassSheet open={open} onOpenChange={(o) => { log('open', o); setOpen(o) }}><GlassSheetTrigger>Send money</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Send money</GlassSheetTitle><GlassSheetBody>
    <GlassStepper aria-label="Transfer" steps={[{ value: 'amount', label: 'Amount' }, { value: 'pin', label: 'PIN' }]} value={step} onValueChange={(s: any) => { log('step', s); setStep(s) }}>
      <GlassStepperPanel value="amount"><output data-amount="" className="block text-center text-4xl">€{amount || '0'}</output><GlassNumberKeypad type="decimal" maxLength={5} value={amount} onValueChange={(v) => { log('amount', v); setAmount(v) }} labels={{ pad: 'Amount' }} className="mx-auto" /></GlassStepperPanel>
      <GlassStepperPanel value="pin"><div className="grid justify-items-center gap-3"><GlassOtpInput aria-label="PIN" length={4} mask autoComplete="off" value={pin} onValueChange={(v) => { setPin(v); if (state === 'wrong') setState('') }} onComplete={check} invalid={state === 'wrong'} success={state === 'right'} disabled={state === 'busy'} /><p role="status" data-state="">{state}</p>
        <GlassNumberKeypad value={pin} onValueChange={(v) => { log('pin', v); setPin(v); if (state === 'wrong') setState('') }} maxLength={4} onComplete={check} disabled={state === 'busy'} labels={{ pad: 'PIN' }}
          corner={<GlassDialog><GlassDialogTrigger asChild><GlassSoftButton variant="bare" size="sm">Forgot?</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Forgot your PIN?</GlassDialogTitle><GlassDialogDescription>We send you a new one.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => log('new pin')}>Send</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>} /></div></GlassStepperPanel>
      <GlassStepperPrevious /><GlassStepperNext disabled={!Number(amount) || step === 'pin'} /></GlassStepper></GlassSheetBody></GlassSheetContent></GlassSheet></div>
}

const FILES: Record<string, any> = { readme: { label: 'readme.md', text: 'Hello' }, notes: { label: 'notes.md', text: 'Milk, bread' }, order: { label: 'order.json', json: { id: 1, items: [{ sku: 'A' }, { sku: 'B' }], customer: { name: 'Ana' } } }, log: { label: 'log.json', json: [1, 2, 3] }, plan: { label: 'plan.md', text: 'Plan' }, todo: { label: 'todo.md', text: 'To do' }, map: { label: 'map.md', text: 'Map' }, trip: { label: 'trip.md', text: 'Trip' } }
/** An editor: the tree opens files in tabs, what was written makes one unsaved, and that one asks before it closes. */
export function Editor() {
  const [ask] = useState(() => createConfirm()); const [texts, setTexts] = useState<Record<string, string>>({}); const [open, setOpen] = useState<string[]>(['readme', 'notes', 'order']); const [tab, setTab] = useState<string | null>('readme'); const [name, setName] = useState('')
  const items: GlassBrowserTab[] = open.map((value) => ({ value, label: FILES[value].label, unsaved: texts[value] !== undefined && texts[value] !== FILES[value].text }))
  return <div className="flex w-full max-w-4xl gap-4"><GlassTreeView aria-label="Files" className="h-96 w-52 shrink-0" items={Object.entries(FILES).map(([value, f]) => ({ value, label: f.label }))} value={tab} onValueChange={(v) => { log('tree', v); if (!v) return; setOpen((o) => (o.includes(v) ? o : [...o, v])); setTab(v) }} />
    <div className="min-w-0 flex-1"><GlassBrowserTabs aria-label="Open files" items={items} onItemsChange={(i) => { log('items', i.map((x) => x.value).join()); setOpen(i.map((x) => x.value)); setTexts((t) => Object.fromEntries(Object.entries(t).filter(([k]) => i.some((x) => x.value === k)))) }} value={tab} onValueChange={(t) => { log('tab', t); setTab(t) }} onClose={async (i) => { if (!i.unsaved) return true; setName(i.label); const a = await ask(); log('asked', a); return a }}>
      {items.map((i) => <GlassBrowserTabsPanel key={i.value} value={i.value} keepMounted className="mt-3">{FILES[i.value].json ? <GlassJsonViewer title={i.label} data={FILES[i.value].json} search="Search" className="h-72 w-full" /> : <GlassTextarea aria-label={i.label} rows={4} value={texts[i.value] ?? FILES[i.value].text} onChange={(e: any) => { const v = e.target.value; setTexts((t) => ({ ...t, [i.value]: v })) }} />}</GlassBrowserTabsPanel>)}{!items.length && <p>Nothing is open.</p>}</GlassBrowserTabs></div>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close {name}?</GlassDialogTitle><GlassDialogDescription>Not saved.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}

/** The header of an app: a bell beside who one is, over the page's toasts; a request in it is answered there, a deletion asks, a letter opens. */
export function Header() {
  const [news, setNews] = useToastNotifications({ defaultItems: [{ id: 'nino', group: 'People', title: 'Nino follows you', time: Date.now() - 6e4, actions: <GlassFollowButton size="sm" aria-label="Follow Nino" onPressedChange={(v: boolean) => { log('follow', v); return wait(400) as any }} /> }, { id: 'disk', group: 'Storage', title: 'The disk is full', type: 'warning', time: Date.now() - 12e4, actions: <GlassPopconfirm size="sm" title="Empty the bin?" confirmLabel="Empty" onConfirm={async () => { log('empty'); await wait(400) }}>Empty bin</GlassPopconfirm> }] as any, from: (t) => ({ group: 'App', onSelect: () => { log('chose', t.title); setLetter(String(t.title)) } }) })
  const [letter, setLetter] = useState<string | null>(null); const [n, setN] = useState(0)
  return <div><GlassNavbar><GlassNavbarBrand href="#">Wayfare</GlassNavbarBrand><GlassNavbarActions><GlassNotificationBell variant="plain" items={news} onItemsChange={(i) => { log('news', i.length, i.filter((x) => !x.read).length); setNews(i) }} /><GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com' }}><GlassMenuItem onSelect={() => log('settings')}>Settings</GlassMenuItem><GlassMenuItem onSelect={() => { const was = news; setNews([]); toast('All cleared', { action: { label: 'Undo', onAction: () => { log('undo'); setNews((now) => [...now, ...was]) } } }) }}>Clear news</GlassMenuItem></GlassUserMenu></GlassNavbarActions></GlassNavbar>
    <div className="flex gap-2 p-4"><GlassButton onClick={() => { setN(n + 1); toast(`Letter ${n + 1}`) }}>Letter</GlassButton><GlassButton onClick={() => { setN(n + 1); void toast.promise(wait(900).then(() => { if (n % 2) throw new Error('x') }), { loading: 'Saving', success: 'Saved', error: 'Not saved' } as any) }}>Save</GlassButton></div><GlassToaster side="bottom" />
    <GlassDialog open={!!letter} onOpenChange={(o) => { log('dialog', o); if (!o) setLetter(null) }}><GlassDialogContent><GlassDialogTitle>{letter}</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
