import { useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCommentThread, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassUserMenu, GlassUserMenuAccounts, type GlassUser } from '@/components/liquid-glass/glass-user-menu'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { FILES, ICONS } from './g'

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const at = () => { const e = document.activeElement; return !e || e === document.body ? 'BODY' : (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 30) }
const say = (n: string, ...a: any[]) => void w.log.push([n, ...a, at()])
const Page = ({ children }: { children: ReactNode }) => <main className="mx-auto max-w-xl p-6"><GlassButton>Before</GlassButton><div className="py-6">{children}</div><GlassButton>After</GlassButton></main>
const More = ({ label = 'More', children }: { label?: string; children: ReactNode }) => <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" variant="bare" iconOnly aria-label={label}><Glyph name="more" /></GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end">{children}</GlassMenuContent></GlassMenu>
/** A question the page asks, opened by its state. */
const Ask = ({ open, onOpenChange, onYes, title = 'Delete it?' }: { open: boolean; onOpenChange: (o: boolean) => void; onYes: () => void; title?: string }) => <GlassDialog alert open={open} onOpenChange={onOpenChange}><GlassDialogContent><GlassDialogTitle>{title}</GlassDialogTitle><GlassDialogDescription>It cannot be undone.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" onClick={onYes}>Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
const Edit = ({ open, onOpenChange, children }: { open: boolean; onOpenChange: (o: boolean) => void; children?: ReactNode }) => <GlassDialog open={open} onOpenChange={onOpenChange}><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><GlassInput aria-label="Words" className="w-full" />{children}<GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>

// ── Card Stack: a card with a menu, a dialog, a select, a popover ──
const Card = ({ t, onDone }: { t: string; onDone: () => void }) => {
  const [ask, setAsk] = useState(false)
  const [edit, setEdit] = useState(false)
  return <div className="flex h-full flex-col gap-2"><div className="flex justify-between"><h3>{t}</h3><More label={`More ${t}`}><GlassMenuItem onSelect={() => setEdit(true)}>Edit</GlassMenuItem><GlassMenuItem onSelect={() => setAsk(true)}>Delete</GlassMenuItem></More></div><GlassSelect label={`Who ${t}`} defaultValue="a" options={[{ value: 'a', label: 'Ana' }, { value: 'b', label: 'Mei' }]} /><GlassPopover><GlassPopoverTrigger>Note {t}</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Note</GlassPopoverTitle><GlassInput aria-label="Note" className="w-full" /></GlassPopoverContent></GlassPopover><Edit open={edit} onOpenChange={setEdit} /><Ask open={ask} onOpenChange={setAsk} onYes={onDone} /></div>
}
export const Stack = () => { const [all, set] = useState(['One', 'Two', 'Three', 'Four']); return <Page><GlassCardStack aria-label="Jobs" className="h-72 max-w-80" onValueChange={(v) => say('card', v)}>{all.map((t) => <Card key={t} t={t} onDone={() => set((a) => a.filter((x) => x !== t))} />)}</GlassCardStack></Page> }
/** From inside onValueChange: flushSync, the card thrown away. */
export const StackNow = () => { const [n, set] = useState(0); const [on, setOn] = useState(true); return <Page>{on ? <GlassCardStack aria-label="Jobs" className="h-48 max-w-80" value={n} onValueChange={(v) => { flushSync(() => set(v)); say('card', v); if (v === 3) setOn(false) }}>{['One', 'Two', 'Three', 'Four'].map((t) => <p key={t}>{t}</p>)}</GlassCardStack> : <p>All done</p>}</Page> }

// ── Comment Thread ──
const TALK: GlassComment[] = [{ id: 'a', author: 'Ana', body: 'The bridge is closed.', replies: [{ id: 'b', author: 'Mina', body: 'Then I bring breakfast.', mine: true }] }, { id: 'c', author: 'Kwame', body: 'Room for a bicycle?', mine: true, likes: 2 }, { id: 'd', author: 'Yuki', body: 'Yes.' }]
const without = (l: readonly GlassComment[], id: string): GlassComment[] => l.filter((x) => x.id !== id).map((x) => ({ ...x, replies: x.replies && without(x.replies, id) }))
export const Talk = () => {
  const [list, set] = useState(TALK); const [ask, setAsk] = useState<GlassComment | null>(null); const [report, setReport] = useState<GlassComment | null>(null)
  return <Page><GlassCommentThread aria-label="Comments" comments={list} onSend={(t, to) => { flushSync(() => set((l) => [...l, { id: `n${l.length}`, author: 'Me', body: t }])); say('send', t, to?.id ?? null) }} onLike={(c, v) => { flushSync(() => set((l) => l.map((x) => (x.id === c.id ? { ...x, liked: v, likes: (x.likes ?? 0) + (v ? 1 : -1) } : x)))); say('like', c.id, v) }} onEdit={(c, t) => { flushSync(() => set((l) => l.map((x) => (x.id === c.id ? { ...x, body: t } : x)))); say('edit', c.id, t) }} onRemove={setAsk} menu={(c) => <><GlassMenuItem onSelect={() => setReport(c)}>Report</GlassMenuItem><GlassMenuSub><GlassMenuSubTrigger>Send to</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => say('sendto', c.id)}>Mail</GlassMenuItem></GlassMenuSubContent></GlassMenuSub></>} />
    <Ask open={!!ask} onOpenChange={(o) => o || setAsk(null)} onYes={() => set((l) => without(l, ask!.id))} /><Edit open={!!report} onOpenChange={(o) => o || setReport(null)} /></Page>
}
/** The thread in a dialog that goes with the first comment. */
export const TalkGoes = () => { const [open, setOpen] = useState(false); const [list, set] = useState(TALK); return <Page><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Talk</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Talk</GlassDialogTitle><GlassCommentThread aria-label="Comments" comments={list} onSend={async (t) => { say('send', t); await wait(100); set((l) => [...l, { id: `n${l.length}`, author: 'Me', body: t }]); setOpen(false) }} /></GlassDialogContent></GlassDialog></Page> }

// ── Quick Look ──
export const Look = () => {
  const [files, set] = useState<GlassQuickLookFile[]>([{ name: 'Form.plan', content: <div className="m-auto w-60"><GlassSelect label="Room" defaultValue="a" options={[{ value: 'a', label: 'Large' }, { value: 'b', label: 'Small' }]} /><GlassInput aria-label="Name in it" /></div> }, ...FILES])
  const [ask, setAsk] = useState<string | null>(null); const [edit, setEdit] = useState(false)
  return <Page><GlassQuickLook files={files} onOpenChange={(o) => say('open', o)} onIndexChange={(i) => { say('at', i) }} actions={(file) => <>
    <More label="More"><GlassMenuItem onSelect={() => setEdit(true)}>Rename</GlassMenuItem><GlassMenuItem onSelect={() => setAsk(file.name)}>Delete</GlassMenuItem></More>
    <GlassPopover><GlassPopoverTrigger className="h-10 px-4">Info</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Info</GlassPopoverTitle><GlassInput aria-label="Tag" className="w-full" /></GlassPopoverContent></GlassPopover>
    <Edit open={edit} onOpenChange={setEdit} /><Ask open={!!ask} onOpenChange={(o) => o || setAsk(null)} onYes={() => set((l) => l.filter((f) => f.name !== ask))} />
    <GlassShareSheet><GlassShareSheetTrigger size="sm">Share</GlassShareSheetTrigger><GlassShareSheetContent title={file.name}><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana" onSelect={() => say('to')} /></GlassShareSheetRow></GlassShareSheetContent></GlassShareSheet></>}>
    <div className="flex flex-wrap">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook></Page>
}
/** From inside: flushSync in onIndexChange; closing at the last. */
export const LookNow = () => { const [i, set] = useState(0); const [open, setOpen] = useState(false); return <Page><GlassQuickLook files={FILES} index={i} open={open} onOpenChange={(o) => { flushSync(() => setOpen(o)); say('open', o) }} onIndexChange={(n) => { flushSync(() => set(n)); say('at', n); if (n === 2) setOpen(false) }}><div className="flex">{FILES.map((f, k) => <GlassQuickLookItem key={f.name} index={k} />)}</div></GlassQuickLook></Page> }

// ── Share Sheet ──
export const Share = () => {
  const [mail, setMail] = useState(false); const [ask, setAsk] = useState(false); const [on, setOn] = useState(true)
  return <Page>{on ? <GlassShareSheet onOpenChange={(o) => say('open', o)}><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="/walks" description={<span className="inline-flex items-center">Anybody <More label="Who"><GlassMenuItem onSelect={() => say('who')}>Only me</GlassMenuItem></More></span>}>
    <GlassShareSheetRow label="Apps"><GlassShareSheetTarget label="Mail" icon={<Glyph name="mail" />} color="#0a6cff" onSelect={() => { setMail(true); say('mail') }} /><GlassShareSheetTarget label="Asks" onSelect={(e) => { e.preventDefault(); setAsk(true) }} /><GlassShareSheetTarget label="Goes" onSelect={() => { flushSync(() => setOn(false)); say('gone') }} /><GlassShareSheetTarget label="Late" onSelect={async () => { await wait(400); setMail(true) }} /></GlassShareSheetRow>
    <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say('copied', t)} /><GlassShareSheetAction label="Edit" onSelect={() => setMail(true)} /></GlassShareSheetActions><Ask open={ask} onOpenChange={setAsk} onYes={() => say('yes')} title="Send to all?" /></GlassShareSheetContent></GlassShareSheet> : <p>Gone</p>}<Edit open={mail} onOpenChange={setMail} /></Page>
}
/** Closed by the page as the address is copied. */
export const ShareCopy = () => { const [o, set] = useState(false); return <Page><GlassShareSheet open={o} onOpenChange={set}><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Walk" url="/walks"><GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => { say('copied', t); set(false) }} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></Page> }

// ── User Menu, Language, Workspace ──
export const User = () => {
  const [user, setUser] = useState<GlassUser | null>({ name: 'Ana', email: 'ana@example.com' }); const [edit, setEdit] = useState(false); const [ask, setAsk] = useState(false); const [acc, setAcc] = useState('a')
  return <Page>{user ? <GlassUserMenu user={user} onOpenChange={(o) => say('open', o)}><GlassMenuItem onSelect={() => { setEdit(true); say('settings') }}>Settings</GlassMenuItem><GlassUserMenuAccounts value={acc} onValueChange={(v) => { flushSync(() => { setAcc(v); setUser({ name: v === 'a' ? 'Ana' : 'Tide', email: `${v}@example.com` }) }); say('account', v) }} accounts={[{ value: 'a', name: 'Ana' }, { value: 'b', name: 'Tide' }]} /><GlassMenuSub><GlassMenuSubTrigger>Language</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => say('de')}>Deutsch</GlassMenuItem></GlassMenuSubContent></GlassMenuSub><GlassMenuItem onSelect={() => setAsk(true)}>Sign out</GlassMenuItem><GlassMenuItem onSelect={() => { flushSync(() => setUser(null)); say('out') }}>Leave now</GlassMenuItem></GlassUserMenu> : <GlassButton>Sign in</GlassButton>}
    <Edit open={edit} onOpenChange={setEdit}><GlassLanguageSwitcher languages={['en', 'de', 'fr']} onValueChange={(v) => say('lang', v)} /></Edit><Ask open={ask} onOpenChange={setAsk} onYes={() => setUser(null)} title="Sign out?" /></Page>
}
export const Lang = () => { const [v, set] = useState('en'); return <Page><div key={v}><GlassLanguageSwitcher languages={['en', 'de', 'fr']} value={v} onValueChange={(n) => { flushSync(() => set(n)); document.documentElement.lang = n; say('lang', n) }} /></div><GlassPopover><GlassPopoverTrigger>Settings</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Settings</GlassPopoverTitle><GlassLanguageSwitcher variant="plain" languages={['en', 'de', 'fr']} value={v} onValueChange={(n) => { set(n); say('lang2', n) }} /></GlassPopoverContent></GlassPopover></Page> }
export const Space = () => {
  const [all, setAll] = useState([{ value: 'h', name: 'Harbour' }, { value: 's', name: 'Studio' }]); const [v, set] = useState('h'); const [make, setMake] = useState(false); const [name, setName] = useState(''); const [icon, setIcon] = useState<string | null>('sun')
  return <Page><GlassWorkspaceSwitcher workspaces={all} value={v} onValueChange={async (n) => { say('ws', n); await wait(300); set(n) }} onAdd={() => setMake(true)} onOpenChange={(o) => say('open', o)} />
    <GlassDialog open={make} onOpenChange={setMake}><GlassDialogContent><GlassDialogTitle>New</GlassDialogTitle><form onSubmit={(e) => { e.preventDefault(); say('form', ...new FormData(e.currentTarget).values()); setAll([...all, { value: name, name }]); set(name); setMake(false) }}><GlassInput aria-label="Name" value={name} onValueChange={setName} /><GlassIconPicker name="icon" icons={ICONS} value={icon} onValueChange={setIcon} /><GlassButton type="submit">Create</GlassButton></form></GlassDialogContent></GlassDialog></Page>
}

// ── Fields: in a popover in a dialog, and gone from inside the callback ──
export const Fields = () => {
  const [on, setOn] = useState<Record<string, boolean>>({}); const hide = (k: string) => (v: any) => { say(k, v); if (w.goes) flushSync(() => setOn((o) => ({ ...o, [k]: true }))) }
  const [pop, setPop] = useState(false)
  return <Page><GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><GlassPopover open={pop} onOpenChange={setPop}><GlassPopoverTrigger>Popover</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Inner</GlassPopoverTitle><form className="flex flex-col gap-2" onSubmit={(e) => { e.preventDefault(); say('form', JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))) }}>
    {!on.zone && <GlassTimeZonePicker name="zone" aria-label="Zone" defaultValue="Asia/Tbilisi" className="w-full" onValueChange={hide('zone')} />}
    {!on.icon && <GlassIconPicker name="icon" icons={ICONS} defaultValue="sun" onValueChange={hide('icon')} />}
    {!on.own && <GlassIconPicker name="own" icons={ICONS} asChild onValueChange={hide('own')}><GlassSoftButton>Own icon</GlassSoftButton></GlassIconPicker>}
    {!on.keys && <GlassShortcutRecorder name="keys" aria-label="Keys" defaultValue="mod+k" className="w-full" onValueChange={hide('keys')} />}
    {!on.length && <GlassDurationPicker name="length" aria-label="Length" defaultValue={5400000} onValueChange={hide('length')} />}
    <GlassSoftButton type="submit">Send</GlassSoftButton></form></GlassPopoverContent></GlassPopover></GlassDialogContent></GlassDialog></Page>
}
/** Each closes the popover it stands in, from inside its callback. */
export const Shuts = () => <Page>{(['zone', 'icon', 'keys', 'length'] as const).map((k) => <Shut key={k} k={k} />)}</Page>
const Shut = ({ k }: { k: string }) => { const [o, set] = useState(false); const [v, setV] = useState<any>(k === 'length' ? 60000 : null); const p = { value: v, onValueChange: (n: any) => { setV(n); set(false); say(k, n) } }; return <GlassPopover open={o} onOpenChange={set}><GlassPopoverTrigger>{`Open ${k}: ${v}`}</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>{k}</GlassPopoverTitle>{k === 'zone' ? <GlassTimeZonePicker aria-label="Zone" className="w-full" {...p} /> : k === 'icon' ? <GlassIconPicker icons={ICONS} {...p} /> : k === 'keys' ? <GlassShortcutRecorder aria-label="Keys" className="w-full" {...p} /> : <GlassDurationPicker aria-label="Length" {...p} />}</GlassPopoverContent></GlassPopover> }

// ── Read: Testimonial, Spotlight Card, the charts ──
export const Read = () => {
  const [edit, setEdit] = useState(false); const [ask, setAsk] = useState(false); const ref = useRef<HTMLDivElement>(null); const [a, setA] = useState<number | null>(null); const [f, setF] = useState<any>(null)
  return <Page><GlassTestimonial name="Mateo" description="Oaxaca" trailing={<More label="More words"><GlassMenuItem onSelect={() => setEdit(true)}>Report</GlassMenuItem></More>} lines={1}>I changed the date twice and never had to call anyone at all. The second time was half past eleven at night, from a bus with one bar of signal, and the new booking was there.</GlassTestimonial>
    <GlassSpotlightCard ref={ref} className="mt-4 p-5"><h3>Card</h3><More label="More card"><GlassMenuItem onSelect={() => setEdit(true)}>Edit</GlassMenuItem><GlassMenuItem onSelect={() => setAsk(true)}>Delete</GlassMenuItem></More><GlassSelect label="Kind" defaultValue="a" options={[{ value: 'a', label: 'Large' }, { value: 'b', label: 'Small' }]} /><Ask open={ask} onOpenChange={setAsk} onYes={() => say('yes')} /></GlassSpotlightCard>
    <GlassScatterPlot aria-label="Houses" className="mt-4" height={160} data={[{ n: 'A', x: 1, y: 2 }, { n: 'B', x: 2, y: 5 }, { n: 'C', x: 4, y: 3 }]} x="x" y="y" label="n" active={a} onActiveChange={(i) => { flushSync(() => setA(i)); say('active', i) }} />
    <GlassSankeyChart aria-label="Money" height={160} data={[{ from: 'A', to: 'B', value: 5 }, { from: 'B', to: 'C', value: 3 }]} active={f} onActiveChange={(i: any) => { flushSync(() => setF(i)); say('flow', JSON.stringify(i)) }} />
    <Edit open={edit} onOpenChange={setEdit} /></Page>
}
void GlassField; void GlassFieldLabel
