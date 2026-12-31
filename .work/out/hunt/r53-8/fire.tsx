'use client'
// A fire brigade's board: calls on a board, crews, a radio log.
import { useEffect, useState } from 'react'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuSeparator, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const people = ['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Luca Rossi', 'Sara Lind'].map((name, i) => ({ id: name.split(' ')[0]!.toLowerCase(), name, role: ['Leader', 'Driver', 'Pump', 'Ladder', 'Medic'][i]! }))
type Call = { value: string; label: string; description: string; column: string; crew: string[]; water: number }
const first: Call[] = [{ value: 'c1', label: 'Smoke in a cellar', description: 'Mill Street 4', column: 'new', crew: [], water: 100 }, { value: 'c2', label: 'Cat on a roof', description: 'Harbour 12', column: 'new', crew: [], water: 100 }, { value: 'c3', label: 'Oil on the road', description: 'Ring road, exit 3', column: 'out', crew: ['kofi'], water: 60 }]
const cols = [{ value: 'new', label: 'New' }, { value: 'out', label: 'On the way', limit: 2 }, { value: 'done', label: 'Closed' }]
let down = true
export function App() {
  const [page, setPage] = useState('Board'); const [calls, setCalls] = useState<Call[] | null>(null); const [adding, setAdding] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(null); const [duty, setDuty] = useState(true); const [log, setLog] = useState<string[]>(['Shift begins']); const [sort, setSort] = useState('time'); const [prio, setPrio] = useState(''); const [speaking, setSpeaking] = useState(false)
  useEffect(() => { const t = setTimeout(() => setCalls(first), 600); return () => clearTimeout(t) }, [])
  const say = (s: string) => setLog((l) => [...l, s])
  const patch = (id: string, p: Partial<Call>) => setCalls((c) => c!.map((x) => (x.value === id ? { ...x, ...p } : x)))
  const mine = calls?.find((c) => c.value === open)
  const link = (p: (typeof people)[number]) => <GlassHoverCardTrigger key={p.id} href={'#' + p.id} payload={p} onClick={(e) => { e.preventDefault(); setPage('Crew') }}>{p.name}</GlassHoverCardTrigger>
  const move = (next: Call[]) => { const before = calls!; const went = next.find((c) => before.find((b) => b.value === c.value)?.column !== c.column); setCalls(next); if (went) { say(`${went.label}: ${went.column}`); toast(`${went.label} is ${cols.find((c) => c.value === went.column)!.label.toLowerCase()}`, { action: { label: 'Undo', onAction: () => setCalls(before) } }) } }
  const send = async () => { await wait(500); if (down) { down = false; toast.error('The radio did not answer'); throw new Error('no') } patch(open!, { column: 'out' }); say('Sent out'); setOpen(null); toast.success('On the way') }
  return <GlassSidebarProvider storageKey={null} className="min-h-dvh">
    <GlassSidebar className="w-60"><GlassSidebarHeader><GlassSidebarMenuButton size="lg" tooltip="Station 7"><Glyph name="bell" />Station 7</GlassSidebarMenuButton></GlassSidebarHeader>
      <GlassSidebarContent aria-label="Station"><GlassSidebarMenu>{['Board', 'Crew', 'Log'].map((n) => <GlassSidebarMenuItem key={n}><GlassSidebarMenuButton current={page === n} onClick={() => setPage(n)}><Glyph name={n === 'Board' ? 'file' : n === 'Crew' ? 'search' : 'calendar'} />{n}</GlassSidebarMenuButton>{n === 'Board' && calls && <GlassSidebarMenuBadge>{calls.filter((c) => c.column !== 'done').length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
      <GlassSidebarFooter><div className="p-2"><Switch label="On duty" checked={duty} onChange={setDuty} /></div></GlassSidebarFooter></GlassSidebar>
    <GlassSidebarInset className="min-w-0 flex-1 p-4">
      <div className="mb-4 flex items-center gap-2"><GlassSidebarTrigger /><h1 className="me-auto text-2xl font-semibold">{page}</h1>
        <GlassDropdownMenu><GlassDropdownMenuTrigger>{sort === 'time' ? 'Newest first' : 'By name'}</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => setSort('time')}>Newest first</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={() => { setSort('name'); setCalls((c) => c && [...c].sort((a, b) => a.label.localeCompare(b.label))) }}>By name</GlassDropdownMenuItem><GlassDropdownMenuSeparator /><GlassDropdownMenuItem destructive onSelect={() => { const b = calls; setCalls((c) => c!.filter((x) => x.column !== 'done')); toast('Closed calls cleared', { action: { label: 'Undo', onAction: () => setCalls(b) } }) }}>Clear closed</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
      </div>
      {!duty && <GlassAlert tone="orange" title="You are off duty">Calls still come in.</GlassAlert>}
      {page === 'Board' && (calls ? <GlassKanban aria-label="Calls" columns={cols} cards={calls} onCardsChange={move} onAdd={setAdding} disabled={!duty} className="h-[24rem]" renderCard={(c) => <div className="p-3.5"><b>{c.label}</b><p className="text-sm opacity-70">{c.description}</p><button className="mt-2 text-sm underline" onClick={() => setOpen(c.value)}>Open {c.label}</button><span className="ms-2 text-sm">{c.crew.length} crew</span></div>} /> : <GlassSkeleton shape="block" className="h-64" />)}
      {page === 'Crew' && <GlassHoverCard><p className="text-lg">Tonight: {people.map((p, i) => <span key={p.id}>{i ? ', ' : ''}{link(p)}</span>)}.</p><GlassHoverCardContent>{(p: (typeof people)[number]) => <div className="flex gap-3"><GlassAvatar name={p.name} /><div><b>{p.name}</b><p className="text-sm">{p.role}, on {calls?.filter((c) => c.crew.includes(p.id)).length} calls</p></div></div>}</GlassHoverCardContent></GlassHoverCard>}
      {page === 'Log' && <GlassPanel className="grid gap-2 p-4">{log.map((l, i) => <GlassMessage key={i}>{l}</GlassMessage>)}<div className="flex justify-end gap-2">{!speaking && <GlassInput aria-label="Note" className="min-w-0 flex-1" onKeyDown={(e) => { if (e.key === 'Enter' && e.currentTarget.value) { say(e.currentTarget.value) } }} />}<GlassVoiceInput className="w-full" onOpenChange={setSpeaking} onProblem={(p) => say('No microphone: ' + p)} onSend={() => say('Voice note')} /></div></GlassPanel>}
    </GlassSidebarInset>
    <GlassSheet open={!!open} onOpenChange={(o) => { if (!o) setOpen(null) }} side="end"><GlassSheetContent><GlassSheetTitle>{mine?.label ?? 'Call'}</GlassSheetTitle><GlassSheetBody>{mine && <div className="grid gap-4">
      <GlassField><GlassFieldLabel>Crew</GlassFieldLabel><GlassMultiSelect options={people.map((p) => ({ value: p.id, label: p.name, description: p.role }))} value={mine.crew} onValueChange={(crew) => patch(mine.value, { crew })} placeholder="Who goes" selectAll max={4} className="w-full" /></GlassField>
      <RadioGroup label="Urgency" value={prio} onChange={setPrio} options={[{ value: 'low', label: 'Can wait' }, { value: 'high', label: 'Lights and siren' }]} />
      <Progress label="Water" value={mine.water} /><div className="flex gap-2"><GlassButton size="sm" onClick={() => patch(mine.value, { water: Math.max(0, mine.water - 20) })}>Use water</GlassButton><GlassButton size="sm" onClick={() => patch(mine.value, { water: 100 })}>Fill</GlassButton></div>
      <GlassButton material="tinted" className="bg-red-600 text-white" disabled={!mine.crew.length} onClick={() => void send().catch(() => {})}>Send them out</GlassButton></div>}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!adding} onOpenChange={(o) => { if (!o) setAdding(null) }}><GlassDialogContent><GlassDialogTitle>New call</GlassDialogTitle><GlassForm className="grid gap-4" onSubmit={async (v: any) => { await wait(400); if (v.where === 'nowhere') return { where: 'No such street' }; setCalls((c) => [...c!, { value: 'n' + c!.length, label: v.what, description: v.where, column: adding!, crew: [], water: 100 }]); setAdding(null); toast('Call added') }}><GlassField name="what"><GlassFieldLabel>What</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Say what it is</GlassFieldError></GlassField><GlassField name="where"><GlassFieldLabel>Where</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError /></GlassField><GlassFormMessage /><GlassFormSubmit>Add call</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
    <GlassCommandDialog items={[...['Board', 'Crew', 'Log'].map((n) => ({ value: n, label: 'Go to ' + n, group: 'Pages', onSelect: () => setPage(n) })), { value: 'dark', label: 'Dark', group: 'Look', onSelect: () => { document.documentElement.dataset.theme = 'dark' } }, { value: 'call', label: 'Open a call', group: 'Calls', placeholder: 'Which', loadItems: async (q: string) => { await wait(300); if (q === 'x') throw new Error('x'); return (calls ?? []).filter((c) => c.label.toLowerCase().includes(q.toLowerCase())).map((c) => ({ value: 'o' + c.value, label: c.label, onSelect: () => setOpen(c.value) })) } }]} />
    <output data-state="" className="hidden">{JSON.stringify({ page, calls: calls?.map((c) => c.value + ':' + c.column + ':' + c.crew.length + ':' + c.water), adding, open, duty, log: log.length, sort, prio, speaking })}</output><GlassToaster />
  </GlassSidebarProvider>
}
