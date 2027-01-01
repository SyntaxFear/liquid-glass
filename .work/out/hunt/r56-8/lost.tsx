'use client'
// A city's lost property: what was found, who claims it, and handing it over.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassAspectRatio } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFilters, applyFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetDescription, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={d} /></svg>
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="${c}"/><circle cx="450" cy="300" r="160" fill="#fff8"/></svg>`)}`
type F = { id: string; what: string; place: string; found: string; kind: string; tags: string[]; color: string }
const things: F[] = ['Umbrella,Tram 2,cloth,#3b6fb5', 'Wallet,Old bridge,paper,#8a5a33', 'Left glove,Tram 7,cloth,#a33', 'Violin,Central station,other,#c98b2b', 'Keys with a bear,Market,other,#777', 'School bag,Bus 31,cloth,#2a7', 'Passport,Airport bus,paper,#622', 'Sunglasses,River bank,other,#222'].map((s, i) => { const [what, place, kind, color] = s.split(','); return { id: 'f' + i, what, place, kind, color, found: `2026-12-${20 + i}`, tags: i % 2 ? ['small'] : [] } })
const fields: GlassFilterField<F>[] = [{ id: 'what', label: 'Thing' }, { id: 'kind', label: 'Kind', type: 'options', options: [{ value: 'cloth', label: 'Cloth' }, { value: 'paper', label: 'Papers' }, { value: 'other', label: 'Other' }] }, { id: 'found', label: 'Found', type: 'date' }]
const steps = [{ value: 'who', label: 'Who' }, { value: 'how', label: 'How' }, { value: 'sign', label: 'Sign' }]
export function App() {
  const [list, setList] = useState<F[] | null>(null), [filters, setFilters] = useState<GlassFilter[]>([]), [picked, setPicked] = useState<string[]>([]), [open, setOpen] = useState<F | null>(null), [step, setStep] = useState('who'), [how, setHow] = useState('desk'), [who, setWho] = useState(''), [sig, setSig] = useState<any>(null), [log, setLog] = useState<Record<string, string[]>>({}), tries = useRef(0), last = useRef<F | null>(null)
  useEffect(() => { void wait(900).then(() => setList(things)) }, [])
  if (open) last.current = open
  const it = open ?? last.current, now = it && list?.find((x) => x.id === it.id)
  const shown = useMemo(() => applyFilters(list ?? [], filters, fields), [list, filters])
  const begin = (f: F) => { setStep('who'); setWho(''); setSig(null); setOpen(f) }
  const columns: GlassDataTableColumn<F>[] = [{ accessor: 'what', header: 'Thing', sortable: true, cell: (f) => <button className="font-medium underline" onClick={() => begin(f)}>{f.what}</button> }, { accessor: 'place', header: 'Where', sortable: true }, { accessor: 'found', header: 'Found', sortable: true }, { accessor: 'tags', header: 'Marks', cell: (f) => <span className="flex gap-1">{f.tags.map((t) => <GlassChip key={t} size="sm">{t}</GlassChip>)}</span> }]
  const away = (ids: string[], word: string) => { const was = list!; setList(was.filter((x) => !ids.includes(x.id))); setPicked([]); toast(`${ids.length} ${word}`, { action: { label: 'Undo', onAction: () => setList(was) } }) }
  return <main className="min-h-screen bg-white pb-28 text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><GlassNavbar><GlassNavbarBrand href="#">Lost property</GlassNavbarBrand><GlassNavbarActions><GlassSplitButton size="sm" actions={[{ value: 'pdf', label: 'Print list' }, { value: 'mail', label: 'Mail list' }]} onAction={async () => { await wait(500); if (!tries.current++) throw new Error('x') }} pendingLabel="Sending" /></GlassNavbarActions></GlassNavbar>
    <div className="mx-auto grid max-w-4xl grid-cols-[minmax(0,1fr)] gap-4 p-4"><GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={list?.length ?? 0} />
      <GlassDataTable aria-label="Found things" columns={columns} data={shown} rowId={(f) => f.id} loading={!list} selectable selected={picked} onSelectedChange={setPicked} pageSize={5} empty={<GlassEmptyState size="sm" kind="search" title="Nothing like that" actions={<GlassEmptyStateAction onClick={() => setFilters([])}>Show all</GlassEmptyStateAction>} />} /></div>
    <GlassActionBar count={picked.length} onClear={() => setPicked([])}><GlassToolbarButton priority={1} label="To the store" icon={<I d="M4 8h16v12H4zM8 4h8" />} showLabel onSelect={() => away(picked, 'in the store')} /><GlassToolbarButton label="Give away" icon={<I d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" />} destructive onSelect={() => away(picked, 'given away')} /></GlassActionBar>
    <GlassSheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}><GlassSheetContent>{now && <><GlassSheetTitle>{now.what}</GlassSheetTitle><GlassSheetDescription>{now.place}, {now.found}</GlassSheetDescription><GlassSheetBody><div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <GlassLightbox><div className="grid grid-cols-3 gap-2">{[now.color, '#555', '#99a'].map((c, i) => <GlassAspectRatio key={i} ratio={1}><GlassLightboxImage src={pic(c)} alt={`${now.what} ${i + 1}`} caption={`Side ${i + 1}`} className="size-full" /></GlassAspectRatio>)}</div></GlassLightbox>
      <GlassField name="tags"><GlassFieldLabel>Marks</GlassFieldLabel><GlassTagsInput placeholder="Add a mark" className="w-full" value={now.tags} onValueChange={(tags) => setList((l) => l!.map((x) => (x.id === now.id ? { ...x, tags } : x)))} /></GlassField>
      <GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Hand over"><GlassStepperPanel value="who"><GlassForm onSubmit={async ({ name, phone }: any) => { await wait(300); if (name === 'Nobody') return { name: 'Nobody cannot claim it.' }; setWho(name); setLog((l) => ({ ...l, [now.id]: [...(l[now.id] ?? []), `${name}, ${phone}`] })); setStep('how') }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who claims it?</GlassFieldError></GlassField><GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput defaultCountry="GE" required className="w-full" /><GlassFieldError match="valueMissing">A number to call.</GlassFieldError></GlassField><GlassFormSubmit pendingLabel="Looking">Claim</GlassFormSubmit></GlassForm></GlassStepperPanel>
        <GlassStepperPanel value="how"><GlassChoiceCardGroup aria-label="How" value={how} onValueChange={(v: any) => setHow(v)}><GlassChoiceCard value="desk" title="At the desk" description="Today until six" trailing="Free" /><GlassChoiceCard value="post" title="By post" description="Three days" trailing="$6" /></GlassChoiceCardGroup>{how === 'desk' && <GlassQrCode size="sm" value={`https://lost.example/${now.id}`} />}<div className="mt-3 flex justify-between"><GlassStepperPrevious /><GlassStepperNext /></div></GlassStepperPanel>
        <GlassStepperPanel value="sign"><GlassSignaturePad value={sig} onValueChange={setSig} /><div className="mt-3 flex justify-between"><GlassStepperPrevious /></div><GlassSlideToConfirm className="mt-3 w-full" disabled={!sig} pendingLabel="Closing" successLabel="Handed over" onConfirm={async () => { await wait(500); if (tries.current++ < 2) throw new Error('x'); setTimeout(() => { setOpen(null); away([now.id], `to ${who}`) }, 500) }}>Slide to hand it over</GlassSlideToConfirm></GlassStepperPanel></GlassStepper>
      <GlassTimeline aria-label="What happened" items={[{ id: 'a', title: 'Found', time: now.found }, ...(log[now.id] ?? []).map((b, i) => ({ id: 'b' + i, title: 'Claimed', body: b, active: true }))]} /></div></GlassSheetBody></>}</GlassSheetContent></GlassSheet><GlassToaster />
    <output hidden data-state="">{JSON.stringify({ n: list?.length, shown: shown.length, filters, picked, open: open?.id, step, how, who, sig: !!sig, tags: now?.tags })}</output></main>
}
