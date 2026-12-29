// Files in a drawer of a data table's row and in a form: share menu, rename in a dialog, delete with a question, a note in a view of one's own; filter, order, language changed while it is open.
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.log = []; const say = (...a: unknown[]) => void w.log.push(a.join(' '))
const text = (s: string) => `data:text/plain,${encodeURIComponent(s)}`
const START: GlassQuickLookFile[] = [{ name: 'Costs.csv', size: 90, src: text('a,b\n1,2\n') }, { name: 'Letter.md', size: 640, src: text('# Dear\n'.repeat(200)) }, { name: 'days.ts', size: 90, src: text('const a = 1\n') }]
const Files = () => {
  const [files, set] = useState(START), [name, setName] = useState<string | null>(null), [gone, setGone] = useState<string | null>(null), [toast] = useState(() => createToaster()), [seen, setSeen] = useState<string[]>([])
  const drop = (n: string) => { const was = files; set((a) => a.filter((f) => f.name !== n)); toast.success(`${n} is gone`, { action: { label: 'Undo', onAction: () => set(was) } }) }
  return <><GlassQuickLook files={files} onOpenChange={(o) => say('open', o)} onIndexChange={(i) => { say('index', i); setSeen((s) => [...new Set([...s, files[i].name])]) }} actions={(f) => <><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" variant="bare" iconOnly aria-label="More">M</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setName(f.name)}>Rename</GlassMenuItem><GlassMenuItem onSelect={() => setGone(f.name)}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu></>}>
    <GlassItemGroup>{files.map((f, i) => <GlassItem key={f.name} asChild title={f.name} meta={seen.includes(f.name) ? 'seen' : ''}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup></GlassQuickLook>
    {createPortal(<><GlassDialog open={name !== null} onOpenChange={(o) => !o && setName(null)}><GlassDialogContent><GlassDialogTitle>Rename</GlassDialogTitle><GlassInput aria-label="name" defaultValue={name ?? ''} onValueChange={(v) => (w.to = v)} /><GlassDialogFooter><GlassDialogClose variant="solid" onClick={() => { const from = name; set((a) => a.map((f) => (f.name === from ? { ...f, name: w.to } : f))) }}>Keep</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog alert open={gone !== null} onOpenChange={(o) => !o && setGone(null)}><GlassDialogContent><GlassDialogTitle>Delete {gone}?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => drop(gone!)}>Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassToaster toaster={toast} /></>, document.body)}</>
}
export const Table = () => <main className="max-w-2xl p-4"><GlassDataTable aria-label="Trips" columns={[{ key: 'trip', header: 'Trip' }] as any} data={[{ id: 1, trip: 'Batumi' }, { id: 2, trip: 'Lisbon' }]} detail={() => <Files />} /></main>
export const Form = () => <main className="max-w-md p-4"><GlassForm onSubmit={(v) => say('SENT', JSON.stringify(v))}><GlassField name="title"><GlassFieldLabel>Title</GlassFieldLabel><GlassInput className="w-full" /></GlassField><Files /><GlassFormSubmit>Send</GlassFormSubmit></GlassForm><GlassButton>out</GlassButton></main>
