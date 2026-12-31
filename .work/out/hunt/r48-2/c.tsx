import { useMemo, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarToggle } from '@/components/liquid-glass/glass-toolbar'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))

const CALLS = [{ id: 'a1', path: '/orders', status: 200, body: { id: 1, items: [{ sku: 'LAMP', price: 48 }, { sku: 'RUG', price: 120 }], customer: { name: 'Ana', email: 'ana@example.com' } } }, { id: 'a2', path: '/people', status: 200, body: Array.from({ length: 60 }, (_, i) => ({ id: i, name: `Person ${i}` })) }, { id: 'a3', path: '/tax', status: 500, body: { error: 'No rate', at: null } }]
/** Calls of an API in a table; the answer of one in a dialog, looked through; settings typed as JSON and read beside. */
export function Api() {
  const [at, setAt] = useState<string | null>(null); const [text, setText] = useState('{\n  "radius": 12,\n  "colors": { "ink": "#111", "sky": "#0af" }\n}'); const call = CALLS.find((c) => c.id === at); const last = useRef<any>({}); if (call) last.current = call; const good = useRef<any>({})
  const data = useMemo(() => { try { good.current = JSON.parse(text) } catch {} return good.current }, [text])
  return <div className="flex w-full max-w-4xl flex-col gap-4 p-3"><GlassDataTable aria-label="Calls" columns={[{ accessor: 'path', header: 'Path', sortable: true }, { accessor: 'status', header: 'Status' }, { accessor: 'id', header: '', cell: (c: any) => <GlassSoftButton size="sm" onClick={() => setAt(c.id)}>Answer {c.id}</GlassSoftButton> }]} data={CALLS} rowId={(c: any) => c.id} />
    <div className="grid gap-4 md:grid-cols-2"><GlassCodeEditor title="theme.json" lang="json" value={text} onValueChange={setText} rows={6} />
      <GlassContextMenu><GlassContextMenuTrigger><GlassJsonViewer title="As it is read" data={data} onExpandedChange={(e) => log('open', e)} className="h-64 w-full" /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => log('copy text')}>Copy as text</GlassMenuItem></GlassContextMenuContent></GlassContextMenu></div>
    <GlassDialog open={!!call} onOpenChange={(o) => { log('dialog', o); if (!o) setAt(null) }}><GlassDialogContent><GlassDialogTitle>{last.current.path}</GlassDialogTitle><GlassJsonViewer variant="bare" aria-label="Answer" data={last.current.body} search="Find" className="mt-2 h-72 w-full" /><GlassDialogFooter><GlassDialogClose>Shut</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}

const FONTS = [...['Georgia', 'Palatino'].map((family) => ({ family, category: 'Serif' })), ...['Arial', 'Verdana', 'Tahoma'].map((family) => ({ family, category: 'Sans serif' })), ...['Courier New', 'Menlo'].map((family) => ({ family, category: 'Monospace' }))]
/** The fonts of a document in a sheet from below: two pickers that can change places, a third in a form of its own (required, reset), Undo in the toolbar and in a toast; a font that did not come the first time. */
export function Poster() {
  const [past, setPast] = useState<any[]>([]); const [ahead, setAhead] = useState<any[]>([]); const [f, setF] = useState<{ head: string | null; body: string | null }>({ head: 'Georgia', body: 'Arial' }); const [bold, setBold] = useState(false); const tried = useRef<Record<string, number>>({})
  const put = (next: any) => { setPast((p) => [...p, f]); setAhead([]); setF(next) }, undo = () => { const was = past.at(-1); if (!was) return; setAhead((a) => [f, ...a]); setPast(past.slice(0, -1)); setF(was); log('undo', was.head, was.body) }, redo = () => { const [n, ...rest] = ahead; if (!n) return; setPast([...past, f]); setAhead(rest); setF(n) }
  const load = async (family: string) => { const n = (tried.current[family] = (tried.current[family] ?? 0) + 1); log('load', family, n); await wait(100); if (family === 'Verdana' && n === 1) throw new Error('offline') }
  return <div className="flex min-h-[500px] flex-col gap-4 p-4"><GlassToolbar aria-label="Text"><GlassToolbarGroup label="History"><GlassToolbarButton label="Undo" icon={<i>U</i>} disabled={!past.length} onSelect={undo} /><GlassToolbarButton label="Redo" icon={<i>R</i>} disabled={!ahead.length} onSelect={redo} /></GlassToolbarGroup><GlassToolbarToggle label="Bold" icon={<b>B</b>} pressed={bold} onPressedChange={setBold} /></GlassToolbar>
    <h2 data-h="" style={{ fontFamily: f.head ?? undefined, fontWeight: bold ? 700 : 400 }}>Heading {f.head} / {f.body}</h2>
    <GlassSheet side="bottom"><GlassSheetTrigger>Fonts</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Fonts</GlassSheetTitle><GlassSheetBody><div className="grid gap-4 p-1">
      <GlassFontPicker aria-label="Heading" fonts={FONTS} loadFont={load} suggested={[f.head, f.body].filter(Boolean) as string[]} suggestedLabel="In this document" value={f.head} onValueChange={(head) => { log('head', head); put({ ...f, head }) }} className="w-full" /><GlassFontPicker aria-label="Body" fonts={FONTS} loadFont={load} value={f.body} onValueChange={(body) => { log('body', body); put({ ...f, body }) }} className="w-full" />
      <GlassSoftButton onClick={() => put({ head: f.body, body: f.head })}>Change places</GlassSoftButton></div></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <form className="flex max-w-xs flex-col gap-3" onSubmit={(e) => { e.preventDefault(); log('sent', new FormData(e.currentTarget).get('caption')); toast('Saved') }}><GlassField name="caption"><GlassFieldLabel>Captions</GlassFieldLabel><GlassFontPicker fonts={FONTS} required className="w-full" /><GlassFieldError match="valueMissing">Choose a font.</GlassFieldError></GlassField><div className="flex gap-2"><GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton></div></form><GlassToaster /></div>
}

/** How a letter goes: found by a command, read in a sheet beside the drawing, where it is named, coloured or taken out; turned upright or across. */
export function Plan() {
  const [ways, setWays] = useState([{ from: 'Write', to: 'Good?' }, { from: 'Good?', to: 'Print', label: 'Yes' }, { from: 'Good?', to: 'Write', label: 'No' }, { from: 'Print', to: 'Post' }]); const [more, setMore] = useState<Record<string, any>>({}); const [active, setActive] = useState<string | null>(null); const [open, setOpen] = useState<string | null>(null); const [way, setWay] = useState<any>('vertical')
  const ids = [...new Set(ways.flatMap((w) => [w.from, w.to]))]; const last = useRef('Write'); if (open) last.current = open; const id = last.current
  return <div className="flex w-full max-w-3xl flex-col gap-4 p-3"><div className="flex flex-wrap gap-3"><GlassCommandDialog items={ids.map((i) => ({ value: i, label: `Go to ${more[i]?.label ?? i}`, onSelect: () => { log('go', i); setActive(i); setOpen(i) } }))}><GlassDialogTrigger>Find a step</GlassDialogTrigger></GlassCommandDialog><GlassToggleGroup aria-label="Way" value={way} onValueChange={(v: any) => v && setWay(v)}><GlassToggleGroupItem value="vertical">Down</GlassToggleGroupItem><GlassToggleGroupItem value="horizontal">Across</GlassToggleGroupItem></GlassToggleGroup><GlassButton disabled={!active} onClick={() => setOpen(active)}>Change {active ?? ''}</GlassButton></div>
    <GlassFlowDiagram aria-label="A letter" orientation={way} data={ways} nodes={Object.entries(more).map(([i, m]) => ({ id: i, ...m }))} active={active} onActiveChange={(a) => { log('active', a); if (a) setActive(a) }} />
    <GlassSheet side="right" open={!!open} onOpenChange={(o) => { log('sheet', o); if (!o) setOpen(null) }}><GlassSheetContent><GlassSheetTitle>{more[id]?.label ?? id}</GlassSheetTitle><GlassSheetBody><div className="grid gap-4 p-1"><GlassInput aria-label="Name" value={more[id]?.label ?? id} onChange={(e: any) => { const label = e.target.value; setMore((m) => ({ ...m, [id]: { ...m[id], label } })) }} /><GlassSelect label="Colour" value={more[id]?.tone ?? 'neutral'} onValueChange={(tone) => setMore((m) => ({ ...m, [id]: { ...m[id], tone } }))} options={['neutral', 'blue', 'green', 'red'].map((v) => ({ value: v, label: v }))} />
      <GlassSoftButton variant="destructive" onClick={() => { setWays((w) => w.filter((x) => x.from !== id && x.to !== id)); setOpen(null); setActive(null); toast('Taken out', { action: { label: 'Undo', onAction: () => { setWays(ways); setActive(id) } } }) }}>Take it out</GlassSoftButton></div></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet><GlassToaster /></div>
}

/** The door of an app in a dialog: a passkey whose window is called off, a service that asks in a second dialog, or a name and a password; it shuts when one is in, out again, in again. */
export function Door() {
  const [open, setOpen] = useState(false); const [who, setWho] = useState<string | null>(null); const [last, setLast] = useState<string | null>(null); const [ask] = useState(() => createConfirm()); const n = useRef(0)
  const signIn = async (way: string) => { log('way', way); n.current++; if (way === 'passkey') { await wait(500); if (n.current % 2) throw new DOMException('no', 'AbortError'); throw new Error('unknown') } if (way === 'work') { if (!(await ask())) throw new DOMException('no', 'AbortError'); await wait(500) } setWho(way); setLast(way); setOpen(false) }
  return <div className="p-4"><p data-who="">{who ?? 'nobody'}</p>{who ? <GlassButton onClick={() => setWho(null)}>Sign out</GlassButton> : <GlassButton onClick={() => setOpen(true)}>Sign in</GlassButton>}
    <GlassDialog open={open} onOpenChange={(o) => { log('open', o); setOpen(o) }}><GlassDialogContent><GlassDialogTitle>Welcome back</GlassDialogTitle><div className="mt-4 grid gap-4">
      <GlassSignInButtons onSignIn={signIn} last={last}><GlassSignInButton value="passkey" icon={<i>P</i>}>Continue with a passkey</GlassSignInButton><GlassSignInButton value="work" icon={<i>W</i>}>Continue with work</GlassSignInButton></GlassSignInButtons><GlassSeparator>or</GlassSeparator>
      <GlassForm onSubmit={async (v: any) => { log('form', v); await wait(300); if (v.password !== 'right') return { password: 'Not that one.' }; setWho('form'); setLast(null); setOpen(false) }}><GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /></GlassField><GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput required className="w-full" /><GlassFieldError /></GlassField><GlassFormMessage /><GlassFormSubmit>Go in</GlassFormSubmit></GlassForm></div></GlassDialogContent></GlassDialog>
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Work account</GlassDialogTitle><GlassDialogDescription>Let this app know your name?</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Allow</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
