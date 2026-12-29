// A page that answers: dialogs, menus, sorting, removing, language.
import { useEffect, useMemo, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.log = []; const L = (s: string) => w.log.push(s)
const wait = (ms: number) => new Promise<void>((y) => setTimeout(y, ms))
const FIRST = [{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Bring your friends' }, { value: 'c', label: 'Plan a trip' }, { value: 'd', label: 'Tell us more' }]
const mode = new URLSearchParams(globalThis.location?.search ?? '').get('mode') ?? ''
/** Steps whose action opens a dialog, where the work is done; the page sorts what is done to the end. */
export const Steps = () => {
  const [done, setDone] = useState<string[]>(['a']), [shown, setShown] = useState(true)
  const finish = (s: string) => { L('done ' + s); setDone((x) => [...new Set([...x, s])]) }
  const steps = mode === 'sort' ? [...FIRST].sort((x, y) => +done.includes(x.value) - +done.includes(y.value)) : mode === 'gone' ? FIRST.filter((s) => !done.includes(s.value)) : FIRST
  return <main className="flex flex-col items-start gap-4 p-4">{shown && <GlassOnboardingChecklist title="Get started" doneTitle="All set" value={done} onValueChange={(v) => { L('value ' + v); setDone(v) }} onDismiss={() => setShown(false)} steps={steps.map((s) => ({ ...s, description: 'What ' + s.label + ' is for.', action:
    s.value === 'b' ? <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Invite</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Invite</GlassDialogTitle><GlassForm onSubmit={async () => { await wait(200); finish('b') }}><GlassField name="mail"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput required className="w-full" /></GlassField><GlassFormSubmit successLabel="Invited">Send it</GlassFormSubmit></GlassForm><GlassDialogFooter><GlassDialogClose>Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    : s.value === 'c' ? <GlassSheet><GlassSheetTrigger asChild><GlassSoftButton>New trip</GlassSoftButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>New trip</GlassSheetTitle><GlassSheetBody><p>Where to?</p><GlassSoftButton onClick={() => finish('c')}>Make it</GlassSoftButton></GlassSheetBody></GlassSheetContent></GlassSheet>
    : <GlassSoftButton onClick={() => finish(s.value)}>Do {s.value}</GlassSoftButton> }))} />}<GlassButton>after</GlassButton></main>
}
/** Cards whose back has a dialog, a menu, a select. */
export const Flips = () => {
  const [n, setN] = useState(0)
  return <main className="flex gap-4 p-4"><GlassFlipCard aria-label="Porto" className="h-72 w-72 p-5" onFlippedChange={(f) => { L('flipped ' + f); setN(n + 1) }} front={<h3 className="pe-8">Porto</h3>} back={<div className="flex flex-col items-start gap-3 pe-8"><p>Three nights.</p>
    <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton>Book it</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Book Porto?</GlassDialogTitle><GlassDialogDescription>It cannot be taken back.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => L('booked')}>Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => L('hide')}>Hide</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassSelect label="Nights" options={[{ value: '1', label: 'One' }, { value: '2', label: 'Two' }]} onValueChange={(v) => L('nights ' + v)} />
    <GlassPopover><GlassPopoverTrigger asChild><GlassSoftButton>Why</GlassSoftButton></GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Why Porto</GlassPopoverTitle><p>The river of it.</p></GlassPopoverContent></GlassPopover></div>} /><GlassButton>after</GlassButton></main>
}
/** A time is confirmed in a dialog; the time that was taken goes. */
export const Book = () => {
  const [slots, setSlots] = useState(['2026-10-16T09:00', '2026-10-16T09:30', '2026-10-16T14:00', '2026-10-19T10:00']), [value, setValue] = useState<string | null>(null), [ask, setAsk] = useState(false), [mine, setMine] = useState<string[]>([])
  return <main className="flex flex-col items-start gap-4 p-4"><GlassField name="slot"><GlassFieldLabel>Time</GlassFieldLabel><GlassBookingSlots today="2026-10-15" slots={slots} value={value} loading={mode === 'load' && ask} disabled={mode === 'off' && ask} onValueChange={(v) => { L('slot ' + v); setValue(v); setAsk(true) }} /></GlassField>
    <GlassDialog open={ask} onOpenChange={(o) => { setAsk(o); if (!o) setValue(null) }}><GlassDialogContent><GlassDialogTitle>Take {value}?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setMine((m) => [...m, value!]); setSlots((s) => s.filter((x) => x !== value)); toast.success('Booked') }}>Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <p id="mine">{mine.join(' ')}</p><GlassButton>after</GlassButton><GlassToaster /></main>
}
/** Countries added one after another; the page's language follows; a field that is off while its cities come. */
export const Lands = () => {
  const [list, setList] = useState<string[]>([]), [v, setV] = useState<string | null>(null), [one, setOne] = useState<string | null>('DE'), [busy, setBusy] = useState(false)
  useEffect(() => { document.documentElement.lang = one === 'FR' ? 'fr' : one === 'DE' ? 'de' : 'en' }, [one])
  return <main className="flex max-w-md flex-col gap-4 p-4"><GlassCountryPicker aria-label="Add" value={v} countries={['FR', 'DE', 'IT', 'GE', 'TR'].filter((c) => !list.includes(c))} onValueChange={(c) => { L('add ' + c); if (c) setList((l) => [...l, c]); setV(null) }} className="w-full" /><p id="list">{list.join(' ')}</p>
    <GlassCountryPicker aria-label="Home" value={one} onValueChange={(c) => { L('home ' + c); setOne(c) }} className="w-full" />
    <GlassCountryPicker aria-label="Slow" disabled={busy} onValueChange={async (c) => { L('slow ' + c); setBusy(true); await wait(300); setBusy(false) }} className="w-full" /><GlassInput aria-label="City" className="w-full" /></main>
}
/** Shared from a menu of a row; a person opens a dialog to write. */
export const Share = () => {
  const [open, setOpen] = useState(false), [write, setWrite] = useState<string | null>(null), [rows, setRows] = useState(['Harbour', 'Hill', 'Mill'])
  const [what, setWhat] = useState('Harbour')
  return <main className="flex flex-col items-start gap-4 p-4">{rows.map((r) => <div key={r} className="flex items-center gap-3">{r}<GlassMenu><GlassMenuTrigger asChild><GlassSoftButton aria-label={`More of ${r}`}>…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => { setWhat(r); setOpen(true) }}>Share</GlassMenuItem></GlassMenuContent></GlassMenu></div>)}
    <GlassShareSheet open={open} onOpenChange={(o) => { L('open ' + o); setOpen(o) }}><GlassShareSheetContent title={what} url={`/walks/${what}`}><GlassShareSheetRow label="People">{['Ana', 'Ben'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={() => setWrite(n)} />)}<GlassShareSheetTarget label="Slow" onSelect={async () => { await wait(500); toast.success('Sent') }} /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy onCopied={() => toast.success('Copied it')} /><GlassShareSheetAction label="Delete" onSelect={() => setRows((x) => x.filter((r) => r !== what))} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
    <GlassDialog open={!!write} onOpenChange={(o) => !o && setWrite(null)}><GlassDialogContent><GlassDialogTitle>To {write}</GlassDialogTitle><GlassInput aria-label="Words" className="w-full" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Send</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassButton>after</GlassButton><GlassToaster /></main>
}
