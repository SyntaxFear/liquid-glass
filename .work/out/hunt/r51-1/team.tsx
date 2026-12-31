import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { InboxIcon, Invoice01Icon, Settings01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassCodeEditor, type GlassCodeProblem } from '@/components/liquid-glass/glass-code-editor'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { useShortcut } from '@ui-sdk/react/shortcuts'

const W: any = window
const log = (...a: any[]) => (W.heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const crew: GlassOrgItem[] = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
  { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki Ito', description: 'Pastry' }, { value: 'tom', label: 'Tom Reed', description: 'Grill' }] },
  { value: 'lena', label: 'Lena Vogt', description: 'Garden', children: [{ value: 'ali', label: 'Ali Kaya', description: 'Herbs' }] },
  { value: 'ines', label: 'Ines Duarte', description: 'Office' }] }]
const find = (l: GlassOrgItem[], v: string | null): GlassOrgItem | undefined => { for (const i of l) { if (i.value === v) return i; const f = i.children && find([...i.children], v); if (f) return f } }
const edit = (l: readonly GlassOrgItem[], v: string, f: (i: GlassOrgItem) => GlassOrgItem | null): GlassOrgItem[] => l.flatMap((i) => { if (i.value === v) { const n = f(i); return n ? [n] : [] } return [i.children ? { ...i, children: edit(i.children, v, f) } : i] })
const flat = (l: readonly GlassOrgItem[]): GlassOrgItem[] => l.flatMap((i) => [i, ...flat(i.children ?? [])])
const PAGES = [['Home', InboxIcon], ['People', UserGroupIcon], ['Plan', Invoice01Icon], ['Settings', Settings01Icon]] as const
const first = '{\n  "color": "#0088ff",\n  "radius": 12\n}'
const read = (t: string): GlassCodeProblem[] => { try { const o = JSON.parse(t); return typeof o.radius === 'number' && o.radius <= 48 ? [] : [{ line: 3, message: 'The radius goes from 0 to 48.' }] } catch { return [{ line: 1, message: 'This is not JSON.' }] } }
export function Team() {
  const [page, setPage] = useState('Home')
  const [steps, setSteps] = useState<string[]>(['name'])
  const [shown, setShown] = useState(true)
  const [people, setPeople] = useState<GlassOrgItem[] | null>(null)
  const [who, setWho] = useState<string | null>(null)
  const [invite, setInvite] = useState(false)
  const [plan, setPlan] = useState('solo'), [paid, setPaid] = useState('month'), [ask, setAsk] = useState<null | { plan: string; yes: () => void; no: () => void }>(null)
  const [files, setFiles] = useState([{ label: 'Photos', value: 4.1e9 }, { label: 'Menus', value: 2.2e9 }, { label: 'Backups', value: 2.9e9 }])
  const [keys, setKeys] = useState<Record<string, string>>({ Search: 'mod+k', Invite: 'alt+i', Theme: '' })
  const [text, setText] = useState(first), [saved, setSaved] = useState(first)
  const [from, setFrom] = useState<string | null>(null), [to, setTo] = useState<string | null>(null)
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [lang, setLang] = useState<string | null>(document.documentElement.lang), [zone, setZone] = useState<string | null>('Asia/Tbilisi')
  const [tab, setTab] = useState('keys')
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { document.documentElement.lang = lang ?? 'en' }, [lang])
  useEffect(() => { if (page !== 'People' || people) return; const t = setTimeout(() => setPeople(crew), 700); return () => clearTimeout(t) }, [page, people])
  useShortcut(keys.Invite, () => { log('invite key'); setInvite(true) }); useShortcut(keys.Theme, () => setDark((d) => !d)); useShortcut(keys.Search, () => log('search'))
  const did = (s: string) => setSteps((all) => all.includes(s) ? all : [...all, s])
  const problems = useMemo(() => read(text), [text])
  const max = plan === 'solo' ? 10e9 : 100e9, used = files.reduce((n, f) => n + f.value, 0)
  const person = people && find(people, who)
  return (
    <GlassSidebarProvider className="min-h-screen bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassSidebar className="w-56">
        <GlassSidebarContent aria-label="House"><GlassSidebarMenu>{PAGES.map(([n, icon]) => <GlassSidebarMenuItem key={n}><GlassSidebarMenuButton href="#main" current={page === n} onClick={(e: any) => { e.preventDefault(); setPage(n) }}><HugeiconsIcon icon={icon} />{n}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
      </GlassSidebar>
      <main id="main" className="min-w-0 flex-1 p-4 pb-20">
        <div className="mb-4 flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-xl font-semibold">{page}</h1><Switch className="ms-auto" label="Dark" checked={dark} onChange={setDark} /></div>
        {page === 'Home' && <div className="grid items-start gap-6 lg:grid-cols-2">
          {shown ? <GlassConfetti active={steps.length === 4} className="w-full"><GlassOnboardingChecklist className="w-full" title="Set up the house" doneTitle="All set" value={steps} onValueChange={(v) => { log('steps', v); setSteps(v) }} onDismiss={() => { setShown(false); toast('Put away', { action: { label: 'Undo', onAction: () => setShown(true) } }) }} steps={[
            { value: 'name', label: 'Give it a name' },
            { value: 'people', label: 'Bring your people', description: 'They see the plan and can add to it.', action: <GlassSoftButton onClick={() => setInvite(true)}>Invite</GlassSoftButton> },
            { value: 'plan', label: 'Take a plan', description: 'Solo is free for good.', action: <GlassSoftButton onClick={() => setPage('Plan')}>See the plans</GlassSoftButton> },
            { value: 'keys', label: 'Choose your keys', description: 'One for each thing.', action: <GlassSoftButton onClick={() => setPage('Settings')}>Settings</GlassSoftButton> }]} /></GlassConfetti> : <GlassSoftButton onClick={() => setShown(true)}>Show the first steps</GlassSoftButton>}
          <div className="grid gap-4"><GlassFlipClock className="w-full max-w-sm" label={zone?.split('/')[1]} timeZone={zone ?? undefined} /><GlassSelect label="Where the house is" value={zone} onValueChange={setZone} options={['Asia/Tbilisi', 'Europe/Lisbon', 'Asia/Tokyo'].map((v) => ({ value: v, label: v.split('/')[1] }))} />
            <GlassStorageMeter label="Files" max={max} data={files} /></div>
        </div>}
        {page === 'People' && <>
          <div className="mb-4"><GlassSoftButton onClick={() => setInvite(true)}>Invite</GlassSoftButton></div>
          <GlassOrgChart aria-label="The house" items={people ?? []} empty={people ? undefined : 'Loading…'} value={who} onValueChange={(v) => { log('who', v); setWho(v) }} />
        </>}
        {page === 'Plan' && <div className="grid gap-8">
          <GlassPricingTable currentPlan={plan} currentPeriod={plan === 'solo' ? undefined : paid} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]}
            plans={[{ value: 'solo', title: 'Solo', price: 0, unit: 'for good', features: ['1 seat', '10 GB'] }, { value: 'team', title: 'Team', price: { month: 15, year: 12 }, highlighted: true, features: ['10 seats', '100 GB'] }, { value: 'house', title: 'House', price: null, priceLabel: 'Let’s talk', href: '#talk', actionLabel: 'Write to us', features: ['All seats'] }]}
            compare={[{ label: 'Seats', values: { solo: 1, team: 10, house: 'All' } }, { label: 'Backups', values: { solo: false, team: true, house: true } }]}
            onChoose={async (pl, pe) => { log('choose', pl, pe); await new Promise<void>((yes, no) => setAsk({ plan: pl, yes, no: () => no(new DOMException('', 'AbortError')) })); await wait(600); if (pl === 'team' && pe === 'year' && !W.bank) { W.bank = 1; toast('The bank said no'); return false } setPlan(pl); setPaid(pe ?? 'month'); did('plan') }} />
          <GlassStorageMeter label="Files" max={max} data={files} />
          <div className="flex flex-wrap gap-2">{files.map((f) => <GlassSoftButton key={f.label} onClick={() => { setFiles((all) => all.filter((o) => o.label !== f.label)); toast(`${f.label} deleted`, { action: { label: 'Undo', onAction: () => setFiles((all) => [...all, f]) } }) }}>Delete {f.label}</GlassSoftButton>)}</div>
          <GlassForm className="max-w-md" onSubmit={async (v: any) => { log('report', v); await wait(500) }}><GlassFieldRow>
            <GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassMonthPicker required max="2026-12" value={from} onValueChange={setFrom} className="w-full" /><GlassFieldError match="valueMissing">Choose the first month.</GlassFieldError></GlassField>
            <GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassMonthPicker required min={from ?? undefined} max="2026-12" value={to} onValueChange={setTo} className="w-full" /><GlassFieldError match="valueMissing">Choose the last month.</GlassFieldError><GlassFieldError match="rangeUnderflow">This is before the first month.</GlassFieldError></GlassField>
          </GlassFieldRow><div className="flex items-center"><GlassFormMessage sent="On its way." /><GlassFormSubmit className="ms-auto" pendingLabel="Sending" successLabel="Sent">Send the bills</GlassFormSubmit></div></GlassForm>
        </div>}
        {page === 'Settings' && <>
          <GlassTabs aria-label="Settings" value={tab} onValueChange={setTab} options={[{ value: 'keys', label: 'Keys' }, { value: 'look', label: 'Look' }, { value: 'lang', label: 'Language' }]} />
          <div className="mt-5 max-w-lg">
            {tab === 'keys' && <ul className="grid gap-3">{Object.keys(keys).map((a) => <li key={a} className="flex items-center justify-between gap-4"><span>{a}</span><GlassShortcutRecorder aria-label={a} className="w-44 shrink-0 sm:w-56" placeholder="None" value={keys[a]} onValueChange={(k) => { log('keys', a, k); setKeys((w) => ({ ...w, [a]: k })); did('keys') }} refuse={(k) => { const o = Object.keys(keys).find((x) => x !== a && keys[x] === k); return o ? `Used by ${o}` : null }} /></li>)}</ul>}
            {tab === 'look' && <><div data-sign className="mb-4 h-14 w-32" style={(() => { try { const o = JSON.parse(saved); return { background: o.color, borderRadius: o.radius } } catch { return {} } })()} /><GlassCodeEditor title="theme.json" lang="json" value={text} onValueChange={setText} problems={problems} /><div className="mt-3 flex gap-2"><GlassSoftButton disabled={!!problems.length || text === saved} onClick={() => { const was = saved; setSaved(text); toast('Saved', { action: { label: 'Undo', onAction: () => { setSaved(was); setText(was) } } }) }}>Save</GlassSoftButton><GlassSoftButton onClick={() => setText(saved)}>Put back</GlassSoftButton></div></>}
            {tab === 'lang' && <GlassSelect label="Language" value={lang} onValueChange={setLang} options={[{ value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }, { value: 'ka', label: 'ქართული' }]} />}
          </div>
        </>}
      </main>
      <GlassSheet side="right" open={!!person} onOpenChange={(o) => !o && setWho(null)}>
        <GlassSheetContent><GlassSheetTitle>{person?.label ?? 'Nobody'}</GlassSheetTitle><GlassSheetBody><p>{person?.description}</p><GlassSoftButton onClick={() => { const v = who!, was = people!; setPeople(edit(was, v, () => null)); setWho(null); toast('Taken off the chart', { action: { label: 'Undo', onAction: () => setPeople(was) } }) }}>Take off the chart</GlassSoftButton></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Close</GlassSheetClose></GlassSheetFooter></GlassSheetContent>
      </GlassSheet>
      <GlassDialog open={invite} onOpenChange={setInvite}>
        <GlassDialogContent><GlassDialogTitle>Invite somebody</GlassDialogTitle>
          <GlassForm onSubmit={async (v: any) => { log('invite', v); await wait(500); if (/^x/.test(v.name)) return { name: 'We cannot reach them.' }; setPeople((all) => edit(all ?? crew, v.boss, (i) => ({ ...i, children: [...(i.children ?? []), { value: v.name, label: v.name, description: 'New' }] }))); did('people'); setInvite(false); toast(`${v.name} is in`) }}>
            <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Enter a name.</GlassFieldError></GlassField>
            <GlassField name="boss"><GlassFieldLabel>Reports to</GlassFieldLabel><GlassSelect className="w-full" defaultValue="ines" options={flat(people ?? crew).map((i) => ({ value: i.value, label: String(i.label) }))} /></GlassField>
            <div className="flex justify-end gap-3"><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit pendingLabel="Inviting" successLabel="Invited">Invite</GlassFormSubmit></div>
          </GlassForm></GlassDialogContent>
      </GlassDialog>
      <GlassDialog open={!!ask} onOpenChange={(o) => { if (!o) { ask?.no(); setAsk(null) } }}>
        <GlassDialogContent><GlassDialogTitle>Take {ask?.plan ?? 'it'}?</GlassDialogTitle><GlassDialogDescription>It begins today.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { ask?.yes() }}>Take it</GlassDialogClose></GlassDialogFooter></GlassDialogContent>
      </GlassDialog>
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
