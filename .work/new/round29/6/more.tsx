import { useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const one: GlassDrawing = { width: 300, height: 160, strokes: [{ color: '#ff383c', points: [[40, 40, 4], [120, 90, 4], [200, 60, 4]] }] }
export const Reset = () => {
  const [d, setD] = useState<GlassDrawing | null>(one), [k, setK] = useState('mod+k')
  w.k = k; w.d = d?.strokes.length ?? 0
  return <main className="p-4"><GlassForm onSubmit={() => {}}><GlassField name="d"><GlassFieldLabel>Drawing</GlassFieldLabel><GlassDrawingCanvas value={d} defaultValue={one} onValueChange={setD} className="h-60" /></GlassField><GlassField name="k"><GlassFieldLabel>Keys</GlassFieldLabel><GlassShortcutRecorder value={k} defaultValue="mod+k" onValueChange={setK} /></GlassField><GlassFormReset>Reset</GlassFormReset></GlassForm></main>
}
export const Draw = () => {
  const [d, setD] = useState<GlassDrawing | null>(null), [ask, setAsk] = useState(false)
  return <main className="p-4"><GlassDrawingCanvas aria-label="Sketch" value={d} onValueChange={(n) => { setD(n); w.log.push(n?.strokes.length ?? 0); if (!n) setAsk(true) }} className="h-72 max-w-xl" /><GlassButton disabled={!d}>Send</GlassButton><GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Cleared</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Fine</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></main>
}
const Bind = ({ keys }: { keys: string }) => { useShortcut(keys, () => void w.log.push('hit ' + keys)); return null }
export const Keys = () => {
  const [k, setK] = useState('mod+k'), [open, setOpen] = useState(false)
  useShortcut('mod+k', () => setOpen(true))
  return <main className="p-4"><GlassDialog><GlassDialogTrigger>Settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Shortcuts</GlassDialogTitle><GlassForm onSubmit={() => void w.log.push('sent')}><GlassField name="a"><GlassFieldLabel>New note</GlassFieldLabel><GlassShortcutRecorder value={k} onValueChange={setK} required refuse={(x) => x === 'mod+j' && 'Used by Join'} /><GlassFieldError match="valueMissing">Needed.</GlassFieldError></GlassField><GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog><Bind keys={k || 'f9'} /><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Command</GlassDialogTitle></GlassDialogContent></GlassDialog></main>
}
const TOWNS = ['Mestia', 'Zhabeshi', 'Adishi', 'Khalde', 'Ushguli', 'Shkhara', 'Batumi', 'Kutaisi', 'Tbilisi', 'Gori', 'Telavi', 'Poti', 'Zugdidi', 'Borjomi', 'Kazbegi', 'Signagi', 'Mtskheta', 'Oni', 'Lentekhi', 'Racha']
const List = ({ q = '', kind = 'all' }) => <ul>{TOWNS.filter((t) => t.toLowerCase().includes(q) && (kind === 'all' || t.length < 6)).map((t) => <li key={t} className="flex h-24 items-center justify-between border-b"><span>{t}</span><GlassSoftButton onClick={() => w.log.push(t)}>Open {t}</GlassSoftButton></li>)}</ul>
const Head = ({ q, setQ, kind, setKind, className }: any) => <GlassPageHeader className={className} title="Towns" description="All of them, from the sea to the glacier." back={<GlassPageHeaderBack href="#trips" onClick={(e: any) => { e.preventDefault(); w.log.push('back') }}>Trips</GlassPageHeaderBack>}
  actions={<><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg">More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => w.log.push('print')}>Print</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDialog><GlassDialogTrigger asChild><GlassSoftButton size="lg" variant="solid">Book</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Book it</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></>}>
  <div className="flex flex-wrap items-center gap-3"><GlassInput aria-label="Filter" value={q} onValueChange={setQ} /><GlassChipGroup aria-label="Kind">{['all', 'short'].map((k) => <GlassChip key={k} pressed={k === kind} onPressedChange={() => setKind(k)}>{k}</GlassChip>)}</GlassChipGroup></div></GlassPageHeader>
export const Head1 = () => { const [q, setQ] = useState(''), [kind, setKind] = useState('all'); return <main className="mx-auto max-w-2xl px-4 pt-2"><Head {...{ q, setQ, kind, setKind }} /><List q={q} kind={kind} /><GlassBackToTop showProgress /></main> }
export const HeadBar = () => { const [q, setQ] = useState(''), [kind, setKind] = useState('all'); return <div><GlassNavbar><GlassNavbarBrand href="#x">Site</GlassNavbarBrand></GlassNavbar><main className="mx-auto max-w-2xl px-4 pt-2"><Head {...{ q, setQ, kind, setKind }} className="top-20" /><List q={q} kind={kind} /><GlassBackToTop /></main></div> }
export const HeadSheet = () => { const [q, setQ] = useState(''), [kind, setKind] = useState('all'); return <main className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle className="sr-only">Towns</GlassSheetTitle><GlassSheetBody><Head {...{ q, setQ, kind, setKind }} /><List q={q} kind={kind} /></GlassSheetBody><GlassBackToTop className="absolute" /></GlassSheetContent></GlassSheet></main> }
export const TabsTop = () => { const [t, setT] = useState<'a' | 'b'>('a'); const box = useRef<HTMLDivElement>(null); return <main className="p-4"><GlassTabs aria-label="Parts" value={t} onValueChange={setT} options={[{ value: 'a', label: 'Long' }, { value: 'b', label: 'Short' }] as any} /><div className="relative"><div ref={box} className="h-96 overflow-y-auto">{t === 'a' ? <List /> : <p>Short</p>}</div><GlassBackToTop after={120} className="absolute" /></div></main> }
export const Spots = () => { const [q, setQ] = useState(''); return <main className="p-4"><GlassInput aria-label="Filter" value={q} onValueChange={setQ} /><GlassSpotlightGroup className="mt-4 grid grid-cols-3 gap-3">{TOWNS.slice(0, 6).filter((t) => t.toLowerCase().includes(q)).map((t) => <GlassSpotlightCard key={t} className="relative p-5"><h3><a href={'#' + t} className="after:absolute after:inset-0">{t}</a></h3><GlassSoftButton className="relative z-1" onClick={() => w.log.push(t)}>Keep {t}</GlassSoftButton></GlassSpotlightCard>)}</GlassSpotlightGroup></main> }
