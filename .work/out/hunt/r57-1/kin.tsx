import { useEffect, useMemo, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassCodeEditor, type GlassCodeProblem, type GlassCodeToken } from '@/components/liquid-glass/glass-code-editor'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const PHOTO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#cdbb9a"/><circle cx="300" cy="300" r="90" fill="#7a5b3a"/><circle cx="620" cy="260" r="90" fill="#9a7448"/><circle cx="930" cy="380" r="70" fill="#5b4630"/><rect y="520" width="1200" height="280" fill="#8d7a58"/></svg>')}`
type Person = { id: string; name: string; born: number; country: string | null; place: string[] | null; x: number; y: number }
const PEOPLE: Person[] = [
  { id: 'i1', name: 'Mariam Kldiashvili', born: 1871, country: 'GE', place: ['ge', 'imereti', 'kutaisi'], x: 25, y: 38 },
  { id: 'i2', name: 'Otto von Hagenstein-Bergenfeld', born: 1866, country: 'DE', place: null, x: 52, y: 33 },
  { id: 'i3', name: 'Eliso', born: 1899, country: null, place: null, x: 78, y: 48 },
]
const ROOTS: GlassCascaderOption[] = [{ value: 'ge', label: 'Georgian National Archive', children: [] }, { value: 'de', label: 'Landesarchiv Berlin', children: [] }, { value: 'own', label: 'Own papers', children: [{ value: 'letters', label: 'Letters' }, { value: 'bible', label: 'Family bible' }] }]
const IN: Record<string, GlassCascaderOption[]> = { ge: [{ value: 'imereti', label: 'Imereti', children: [] }, { value: 'kakheti', label: 'Kakheti', children: [] }], imereti: [{ value: 'kutaisi', label: 'Kutaisi, church books 1860 to 1890' }, { value: 'zestaponi', label: 'Zestaponi' }], kakheti: [{ value: 'telavi', label: 'Telavi' }], de: [{ value: 'mitte', label: 'Mitte' }] }
let failDe = 1, failSend = 1, failErase = 1
const GED = (p: Person) => `0 @${p.id}@ INDI\n1 NAME ${p.name}\n1 BIRT\n2 DATE ${p.born}`
const ged = (code: string): GlassCodeToken[][] => code.split('\n').map((l) => { const m = /^(\d+)( @?\w+@?)?(.*)$/.exec(l); return m ? [{ text: m[1], kind: 'number' }, { text: m[2] ?? '', kind: 'keyword' }, { text: m[3] }] : [{ text: l }] })
const check = (t: string): GlassCodeProblem[] => t.split('\n').flatMap((l, i) => (!/^\d /.test(l) ? [{ line: i + 1, message: 'A line begins with its level.' }] : /DATE (?!\d{4}$)/.test(l) ? [{ line: i + 1, message: 'A year of four digits.' }] : []))
function Record({ p, change, erase, notes, setNotes, markUnsaved }: any) {
  const [text, setText] = useState(GED(p)), problems = useMemo(() => check(text), [text]), dirty = text !== GED(p)
  useEffect(() => markUnsaved(p.id, dirty), [dirty])
  return <div className="grid gap-5 pt-4">
    <GlassForm className="grid grid-cols-1 gap-4 lg:grid-cols-2" onSubmit={async (v: any) => { log('save', v); if (problems.length) return { ged: 'Repair the lines that are marked.' }; await wait(500); change({ ...p, country: v.country || null, place: [v.place].flat().filter(Boolean), born: +/DATE (\d+)/.exec(text)![1], name: /NAME (.*)/.exec(text)![1] }); toast.success('Saved') }}>
      <GlassField name="country"><GlassFieldLabel>Born in</GlassFieldLabel><GlassCountryPicker required defaultValue={p.country} suggested={['GE', 'DE']} className="w-full" /><GlassFieldError match="valueMissing">Where?</GlassFieldError></GlassField>
      <GlassField name="place"><GlassFieldLabel>Found in</GlassFieldLabel><GlassCascader defaultValue={p.place} options={ROOTS} loadChildren={async ({ value }) => { await wait(600); if (value === 'de' && failDe-- > 0) throw new Error('x'); return IN[value] }} search="Search archives" className="w-full" /><GlassFieldHint>The book or the box.</GlassFieldHint></GlassField>
      <div className="lg:col-span-2"><GlassField name="ged"><GlassCodeEditor title={`${p.id}.ged`} lang="gedcom" highlight={ged} rows={5} value={text} onValueChange={setText} problems={problems} /><GlassFieldError match="customError" /></GlassField></div>
      <div className="flex flex-wrap items-center justify-between gap-3 lg:col-span-2"><GlassHoldButton variant="soft" pendingLabel="Erasing" errorLabel="Not erased" onConfirm={() => erase(p.id)}>Hold to erase</GlassHoldButton><GlassFormMessage /><GlassFormSubmit>Save</GlassFormSubmit></div>
    </GlassForm>
    <GlassPanel className="p-5"><GlassCommentThread aria-label={`Notes on ${p.name}`} comments={toCommentTree(notes)} onSend={async (body, to) => { log('send', body, to?.id); await wait(500); if (failSend-- > 0) throw new Error('x'); setNotes((a: any[]) => [...a, { id: 'n' + a.length, parentId: to?.id, author: 'You', mine: true, time: new Date(), body }]) }} onLike={(c, on) => setNotes((a: any[]) => a.map((x) => (x.id === c.id ? { ...x, liked: on, likes: (x.likes ?? 0) + (on ? 1 : -1) } : x)))} onEdit={async (c, body) => { await wait(300); setNotes((a: any[]) => a.map((x) => (x.id === c.id ? { ...x, body, edited: true } : x))) }} onRemove={(c) => setNotes((a: any[]) => a.filter((x) => x.id !== c.id))} /></GlassPanel>
  </div>
}
export function Kin() {
  const [people, setPeople] = useState<Person[] | null>(null), [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'photo', label: 'Photo', icon: <Glyph name="user" />, pinned: true }]), [tab, setTab] = useState<string | null>('photo'), [open, setOpen] = useState<string | null>(null), [view, setView] = useState('tree'), [dark, setDark] = useState(false), [ask] = useState(() => createConfirm()), [asked, setAsked] = useState(''), [been, setBeen] = useState<string[]>([])
  const [notes, setNotes] = useState<any>({ i1: [{ id: 'a', author: 'Cousin Lasha', time: Date.now() - 9e7, body: 'The church book says 1872, page 41.' }, { id: 'b', parentId: 'a', author: 'You', mine: true, time: Date.now() - 8e7, body: 'Old calendar. Still 1871.', likes: 1 }] })
  useEffect(() => { const t = setTimeout(() => setPeople(PEOPLE), 1000); return () => clearTimeout(t) }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const show = (p: Person) => { setTabs((a) => (a.some((t) => t.value === p.id) ? a : [...a, { value: p.id, label: p.name, icon: <Glyph name="user" /> }])); setTab(p.id); setView('tree'); setOpen(null) }
  const words = useMemo(() => { const c: Record<string, number> = {}; for (const p of people ?? []) for (const w of p.name.split(/[ -]/)) c[w] = (c[w] ?? 0) + p.born % 17 + 2; return Object.entries(c).map(([label, value]) => ({ label, value })) }, [people])
  const countries = useCountryOptions({ chosen: been, suggested: ['GE', 'DE'] })
  const markUnsaved = (id: string, unsaved: boolean) => setTabs((a) => a.map((t) => (t.value === id && !!t.unsaved !== unsaved ? { ...t, unsaved } : t)))
  const erase = async (id: string) => { await wait(700); if (failErase-- > 0) throw new Error('x'); const was = people; setPeople((a) => a!.filter((p) => p.id !== id)); const rest = tabs.filter((t) => t.value !== id); setTabs(rest); setTab('photo'); toast('Erased', { action: { label: 'Undo', onAction: () => setPeople(was) } }) }
  const used = [{ label: 'Scans', value: 41e9 }, { label: 'Photos', value: (people?.length ?? 0) * 3.1e9 }, { label: 'Notes', value: Object.values(notes).flat().length * 2e5 }]
  return <GlassSidebarProvider><GlassSidebar><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupLabel>Family</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>{[['tree', 'Records', 'user'], ['names', 'Names', 'search'], ['papers', 'Papers', 'check']].map(([v, l, g]: any) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={view === v} onClick={() => setView(v)}><Glyph name={g} /> {l}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent><GlassSidebarFooter><GlassStorageMeter size="sm" label="Archive" max={64e9} legend={false} data={used} /></GlassSidebarFooter></GlassSidebar>
    <GlassSidebarInset className="bg-[#efe9dc] dark:bg-[#1b1915]"><main className="mx-auto w-full max-w-4xl px-4 pb-40 text-neutral-900 dark:text-white">
      <div className="pt-3"><GlassSidebarTrigger /></div>
      <GlassPageHeader title={view === 'tree' ? 'Hagenstein' : view === 'names' ? 'Names' : 'Papers'} description={people ? `${people.length} people` : 'Loading'} back={view !== 'tree' && <GlassPageHeaderBack asChild><button type="button" onClick={() => setView('tree')}>Records</button></GlassPageHeaderBack>} actions={<><GlassSoftButton size="lg" onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassSoftButton><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" aria-label="People"><Glyph name="more" /></GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end">{(people ?? []).map((p) => <GlassMenuItem key={p.id} onSelect={() => show(p)}>{p.name}</GlassMenuItem>)}</GlassMenuContent></GlassMenu></>} />
      {view === 'tree' && <GlassBrowserTabs aria-label="Open records" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={(v) => { log('tab', v); setTab(v) }} onClose={async (t) => { if (!t.unsaved) return true; setAsked(t.label); return ask() }}>
        <GlassBrowserTabsPanel value="photo" className="pt-4"><GlassHotspots aria-label="Who is who"><img src={PHOTO} width={1200} height={800} alt="Three people" className="h-auto w-full rounded-3xl" />{(people ?? []).map((p) => <GlassHotspot key={p.id} x={p.x} y={p.y} label={p.name} open={open === p.id} onOpenChange={(o) => setOpen((n) => (o ? p.id : n === p.id ? null : n))}><GlassPopoverTitle>{p.name}</GlassPopoverTitle><GlassPopoverDescription>Born {p.born}</GlassPopoverDescription><GlassPopoverClose onClick={() => show(p)}>Open the record</GlassPopoverClose></GlassHotspot>)}</GlassHotspots></GlassBrowserTabsPanel>
        {tabs.filter((t) => t.value !== 'photo').map((t) => { const p = people?.find((x) => x.id === t.value); return <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted>{p && <Record p={p} change={(n: Person) => { setPeople((a) => a!.map((x) => (x.id === n.id ? n : x))); setTabs((a) => a.map((x) => (x.value === n.id ? { ...x, label: n.name } : x))) }} erase={erase} notes={notes[p.id] ?? []} setNotes={(f: any) => setNotes((a: any) => ({ ...a, [p.id]: f(a[p.id] ?? []) }))} markUnsaved={markUnsaved} />}</GlassBrowserTabsPanel> })}
      </GlassBrowserTabs>}
      {view === 'names' && <div className="grid gap-6"><GlassWordCloud aria-label="Names in the family" data={words} empty="No names yet" /><GlassField name="been"><GlassFieldLabel>Countries the family lived in</GlassFieldLabel><GlassMultiSelect {...countries} value={been} onValueChange={setBeen} className="w-full" /></GlassField></div>}
      {view === 'papers' && <div className="grid gap-6"><GlassStorageMeter size="lg" label="Archive" max={64e9} data={used} className="max-w-none" />{Array.from({ length: 14 }, (_, i) => <GlassPanel key={i} className="p-5"><b>Box {i + 1}</b><p>Letters, {1880 + i * 4} to {1883 + i * 4}.</p></GlassPanel>)}</div>}
    </main></GlassSidebarInset>
    <GlassBackToTop showProgress after={300} /><GlassToaster />
    <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close {asked}?</GlassDialogTitle><GlassDialogDescription>It is not saved.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </GlassSidebarProvider>
}
