'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
/** A hospital's ward at night: patients, who is on duty, notes, doses. */
const first = ['Ana', 'Kwame', 'Yuki', 'Mateo', 'Lucía', 'Noah', 'Amara', 'Ivo', 'Leila', 'Tom', 'Priya']
const last = ['Beridze', 'Mensah', 'Tanaka', 'Silva', 'Serrano', 'Berg', 'Okafor', 'Novak', 'Haddad', 'Reed', 'Nair', 'Larsen', 'Costa']
type Patient = { id: number; name: string; bed: string; kilos: number; seen?: boolean }
const PATIENTS: Patient[] = Array.from({ length: 1200 }, (_, i) => ({ id: i + 1, name: `${first[i % 11]} ${last[i % 13]}`, bed: `${1 + Math.floor(i / 60)}.${1 + (i % 60)}`, kilos: 50 + (i % 40) }))
const STAFF = [['mira', 'Mira Sokolova', 'Head nurse', 'Lead'], ['jon', 'Jon Halvorsen', 'Night doctor', 'Lead'], ['ada', 'Ada Nwosu', 'Nurse', 'Nurses'], ['ben', 'Ben Fischer', 'Nurse', 'Nurses'], ['cleo', 'Cleo Marchetti', 'Nurse', 'Nurses'], ['dai', 'Dai Watanabe', 'Porter', 'Others'], ['eva', 'Eva Lindgren', 'Pharmacist', 'Others']] as const
type On = { id: string; under: string | null }
const START: On[] = [{ id: 'mira', under: null }, { id: 'jon', under: null }, { id: 'ada', under: 'mira' }, { id: 'ben', under: 'mira' }]
const nameOf = (id: string) => STAFF.find((s) => s[0] === id)![1]
const tree = (on: On[], under: string | null = null): GlassOrgItem[] => on.filter((o) => o.under === under).map((o) => ({ value: o.id, label: nameOf(o.id), description: STAFF.find((s) => s[0] === o.id)![2], children: tree(on, o.id) }))
type Note = Parameters<typeof toCommentTree>[0][number] & { patient: number }
const NOW = Date.now()
const NOTES: Note[] = [{ id: 'n1', patient: 1, author: 'Ada Nwosu', time: NOW - 36e5, body: 'Slept badly.\nAsked for water twice.', likes: 1 }, { id: 'n2', patient: 1, parentId: 'n1', author: 'Mira Sokolova', time: NOW - 30e5, body: 'Give the window bed when it is free.', mine: true }, { id: 'n3', patient: 2, author: 'Ben Fischer', time: NOW - 50e5, body: 'Fever is down.' }]
let sends = 0, saves = 0
export const App = () => {
  const [page, setPage] = useState('patients')
  const [patients, setPatients] = useState<Patient[] | null>(null)
  const [q, setQ] = useState('')
  const [at, setAt] = useState<number | null>(null)
  const [notes, setNotes] = useState(NOTES)
  const [on, setOn] = useState(START)
  const [who, setWho] = useState<string | null>(null)
  const [team, setTeam] = useState<string[]>([])
  const [dose, setDose] = useState<number | null>(null)
  const [bye, setBye] = useState<Patient | null>(null)
  const [done, setDone] = useState<string[]>([])
  const [hint, setHint] = useState(true)
  const [list] = useState(createVirtualListController)
  useEffect(() => { const t = setTimeout(() => setPatients(PATIENTS), 700); return () => clearTimeout(t) }, [])
  const shown = useMemo(() => (patients ?? []).filter((p) => p.name.toLowerCase().includes(q.toLowerCase())), [patients, q])
  useEffect(() => list.scrollTo(0, { align: 'start' }), [q, list])
  const p = patients?.find((x) => x.id === at) ?? null
  const finish = (s: string) => setDone((d) => (d.includes(s) ? d : [...d, s]))
  const pages = [['patients', 'Patients', 'P'], ['shift', 'Shift', 'S'], ['team', 'Night team', 'N']] as const
  return <GlassSidebarProvider storageKey="ward" className="min-h-dvh">
    <GlassSidebar className="w-60"><GlassSidebarContent aria-label="Ward"><GlassSidebarMenu>{pages.map(([v, l, i]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton href={`#${v}`} current={page === v} onClick={(e) => { e.preventDefault(); setPage(v) }}><span aria-hidden className="grid size-[18px] place-items-center font-semibold">{i}</span>{l}</GlassSidebarMenuButton>{v === 'patients' && patients && <GlassSidebarMenuBadge>{patients.filter((x) => !x.seen).length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
    <main id="main" className="min-w-0 flex-1 space-y-5 p-4">
      <div className="flex items-center gap-2"><GlassSidebarTrigger /><h1 className="text-2xl font-semibold">{pages.find((x) => x[0] === page)![1]}</h1></div>
      {page === 'patients' && <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="min-w-0 space-y-3">
          <GlassInput aria-label="Find a patient" placeholder="Find a patient" value={q} onChange={(e: any) => setQ(e.target.value)} className="w-full" />
          <GlassVirtualList aria-label="Patients" items={shown} itemKey={(x) => x.id} controller={list} estimatedSize={56} empty={patients ? 'Nobody by that name' : 'Fetching the ward'} className="h-96 w-full">
            {(x) => <GlassItem title={x.name} description={`Bed ${x.bed}, ${x.kilos} kg`} meta={x.seen ? 'Seen' : undefined} selected={x.id === at} onClick={() => { log('open ' + x.id); setAt(x.id); setDose(null) }} />}
          </GlassVirtualList>
        </div>
        {hint && <GlassOnboardingChecklist title="First night here" doneTitle="You know the ward" value={done} onValueChange={(v) => { log('steps ' + v); setDone(v) }} onDismiss={() => { setHint(false); toast('Put away', { action: { label: 'Undo', onAction: () => setHint(true) } }) }} steps={[{ value: 'note', label: 'Write a note', description: 'On any patient.', action: <GlassSoftButton onClick={() => setAt(1)}>Open a patient</GlassSoftButton> }, { value: 'dose', label: 'Work out a dose', description: 'With the calculator.' }, { value: 'team', label: 'Put your team together', description: 'Who is here tonight.', action: <GlassSoftButton onClick={() => setPage('shift')}>To the shift</GlassSoftButton> }]} />}
      </div>}
      {page === 'shift' && <GlassForm className="max-w-2xl" onSubmit={async (v: any) => { log('form ' + JSON.stringify(v)); await wait(500); if (saves++ === 0) return { crew: 'Ben Fischer is ill tonight. Take somebody else.' }; setOn((o) => [...o.filter((x) => ['mira', 'jon'].includes(x.id) || team.includes(x.id)), ...team.filter((t) => !o.some((x) => x.id === t)).map((id) => ({ id, under: 'mira' }))]); finish('team'); toast.success('The shift is set') }}>
        <GlassField name="crew"><GlassFieldLabel>Who is here tonight?</GlassFieldLabel><GlassTransferList options={STAFF.slice(2).map(([value, label, description, group]) => ({ value, label, description, group, icon: <GlassAvatar name={label} size="xs" aria-hidden /> }))} value={team} onValueChange={(v) => { log('team ' + v); setTeam(v) }} fromLabel="At home" toLabel="On the ward" filterable required /><GlassFieldError match="valueMissing">Take one at least.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <div className="flex items-center gap-3"><GlassFormMessage /><GlassFormSubmit className="ms-auto" successLabel="Set">Set the shift</GlassFormSubmit></div>
      </GlassForm>}
      {page === 'team' && <div className="space-y-4"><GlassOrgChart aria-label="Night team" items={tree(on)} value={who} onValueChange={(v) => { log('who ' + v); setWho(v) }} />
        {who && on.some((o) => o.id === who) && <div className="flex flex-wrap items-center gap-3"><GlassSelect label="Reports to" value={on.find((o) => o.id === who)!.under ?? 'none'} options={[{ value: 'none', label: 'Nobody' }, ...on.filter((o) => o.id !== who).map((o) => ({ value: o.id, label: nameOf(o.id) }))]} onValueChange={(v) => setOn((all) => { const under = v === 'none' ? null : v; let x: string | null = under; while (x) { if (x === who) { toast.error('That goes in a ring'); return all } x = all.find((o) => o.id === x)?.under ?? null } return all.map((o) => (o.id === who ? { ...o, under } : o)) })} />
          <GlassButton onClick={() => { const was = on; const old = who; const up = on.find((o) => o.id === who)!.under; setOn((all) => all.filter((o) => o.id !== who).map((o) => (o.under === who ? { ...o, under: up } : o))); setWho(null); toast(`${nameOf(old)} goes home`, { action: { label: 'Undo', onAction: () => { setOn(was); setWho(old) } } }) }}>Send home</GlassButton></div>}</div>}
    </main>
    <GlassSheet side="right" open={!!p} onOpenChange={(o) => !o && setAt(null)}><GlassSheetContent><GlassSheetTitle>{p?.name ?? ' '}</GlassSheetTitle><GlassSheetBody className="space-y-5">{p && <>
      <GlassField><GlassFieldLabel>Dose, mg</GlassFieldLabel><div className="flex items-center gap-2"><GlassNumberInput value={dose} onValueChange={setDose} min={0} max={5000} className="min-w-0 flex-1" /><GlassPopover><GlassPopoverTrigger className="h-10 px-4">Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work out the dose"><GlassCalculator size="sm" className="w-full" defaultValue={p.kilos} onResult={(r, sum) => { log(`${sum} = ${r}`); setDose(Math.max(0, Math.round(r))); finish('dose') }} /></GlassPopoverContent></GlassPopover></div></GlassField>
      <GlassCommentThread key={p.id} aria-label="Notes" avatar={<GlassAvatar name="Mira Sokolova" aria-hidden />} comments={toCommentTree(notes.filter((n) => n.patient === p.id))} labels={{ write: 'Write a note', empty: 'No notes yet' }}
        onSend={async (body, to) => { await wait(400); if (sends++ === 0) throw new Error('no line'); setNotes((all) => [...all, { id: 'm' + sends, patient: p.id, parentId: to?.id, author: 'Mira Sokolova', time: Date.now(), body, mine: true, badge: dose ? <GlassChip size="sm">{dose} mg</GlassChip> : undefined }]); finish('note') }}
        onLike={(c, liked) => setNotes((all) => all.map((n) => (n.id === c.id ? { ...n, liked, likes: (n.likes ?? 0) + (liked ? 1 : -1) } : n)))} onEdit={(c, body) => setNotes((all) => all.map((n) => (n.id === c.id ? { ...n, body, edited: true } : n)))}
        menu={(c) => <GlassMenuItem onSelect={() => toast('Told ' + c.author)}>Tell them</GlassMenuItem>}
        onRemove={(c) => { const was = notes; setNotes((all) => all.filter((n) => n.id !== c.id && n.parentId !== c.id)); toast('Note deleted', { action: { label: 'Undo', onAction: () => setNotes(was) } }) }} /></>}</GlassSheetBody>
      <GlassSheetFooter><GlassButton onClick={() => { setPatients((all) => all!.map((x) => (x.id === p?.id ? { ...x, seen: !x.seen } : x))) }}>{p?.seen ? 'Not seen' : 'Seen'}</GlassButton><GlassButton onClick={() => setBye(p)}>Goes home</GlassButton><GlassSheetClose>Close</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!bye} onOpenChange={(o) => !o && setBye(null)}><GlassDialogContent><GlassDialogTitle>Does {bye?.name} go home?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const b = bye!; setAt(null); setPatients((all) => all!.filter((x) => x.id !== b.id)); toast(`${b.name} went home`) }}>Yes, home</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </GlassSidebarProvider>
}
