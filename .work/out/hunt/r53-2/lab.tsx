import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { maskText } from '@/components/liquid-glass/glass-mask'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const dot = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
const MIN = 60_000, MASK = '@@-####/##'
const slide = (c: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900"><rect width="900" height="900" fill="#fbeef4"/>${Array.from({ length: 120 }, (_, i) => `<circle cx="${(i * 173) % 900}" cy="${(i * 97 + (i % 7) * 31) % 900}" r="${10 + (i % 5) * 6}" fill="${c}" opacity="0.7"/><circle cx="${(i * 173) % 900}" cy="${(i * 97 + (i % 7) * 31) % 900}" r="4" fill="#301040"/>`).join('')}</svg>`)
type Sample = { no: string; kind: string; ms: number; grams: number; left: number; words: string[] }
const FIRST: Sample[] = [{ no: 'AB123401', kind: 'yeast', ms: 90 * MIN, grams: 4.5, left: 0, words: ['cloudy', 'yeast', 'sweet'] }, { no: 'KD000702', kind: 'moss', ms: 26 * 60 * MIN, grams: 12, left: 0, words: ['green', 'cloudy', 'slow'] }]
const WORDS: Record<string, number> = { cloudy: 8, yeast: 6, sweet: 4, green: 3, slow: 2, sour: 2, 'red ring': 5 }

export function Lab() {
  const [tab, setTab] = useState('samples'), [samples, setSamples] = useState<Sample[] | null>(null), [look, setLook] = useState<Sample | null>(null), [step, setStep] = useState<'form' | 'done'>('form'), [last, setLast] = useState<Sample | null>(null), [kind, setKind] = useState('all'), [dark, setDark] = useState(false), [runs, setRuns] = useState<{ no: string; left: number }[]>([]), [words, setWords] = useState(WORDS)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { const t = setTimeout(() => setSamples(FIRST), 700); return () => clearTimeout(t) }, [])
  useEffect(() => { if (!runs.length) return; const t = setInterval(() => setRuns((r) => r.map((x) => ({ ...x, left: x.left - MIN })).filter((x) => { if (x.left <= 0) toast(`${maskText(MASK, x.no)} is ready`); return x.left > 0 })), 1500); return () => clearInterval(t) }, [runs.length > 0])
  const long = (ms: number) => [Math.floor(ms / 3600000) && `${Math.floor(ms / 3600000)} h`, `${Math.floor(ms / MIN) % 60} min`].filter(Boolean).join(' ')
  const activities: GlassActivity[] = runs.map((r) => ({ id: r.no, label: `Incubating ${maskText(MASK, r.no)}`, leading: dot, trailing: long(r.left), content: <><GlassPopoverTitle>{maskText(MASK, r.no)}</GlassPopoverTitle><GlassPopoverDescription>{long(r.left)} to go.</GlassPopoverDescription>
    <GlassField><GlassFieldLabel>Time left</GlassFieldLabel><GlassDurationPicker className="w-full" value={r.left} min={MIN} onValueChange={(v) => { say('left', v / MIN); setRuns((a) => a.map((x) => (x.no === r.no ? { ...x, left: v } : x))) }} /></GlassField><GlassSoftButton size="lg" className="w-full" onClick={() => setRuns((a) => a.filter((x) => x.no !== r.no))}>Take it out</GlassSoftButton></> }))
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><GlassToaster />
    <GlassDynamicIsland className="fixed inset-x-0 top-3 z-40" activities={activities} />
    <GlassTabBar aria-label="Lab" value={tab} onValueChange={setTab} items={[{ value: 'samples', label: 'Samples', icon: dot }, { value: 'new', label: 'New', icon: dot }, { value: 'notes', label: 'Notes', icon: dot }]} className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2" />
    <main className="mx-auto max-w-2xl px-4 pt-16 pb-32"><div className="mb-5 flex items-center"><h1 className="flex-1 text-2xl font-semibold">Lab book</h1><GlassButton size="sm" onClick={() => setDark(!dark)}>Theme</GlassButton></div>
      {tab === 'samples' && (samples ? <GlassItemGroup aria-label="Samples">{samples.map((s) => <GlassItem key={s.no} title={maskText(MASK, s.no)} description={`${s.kind}, ${s.grams} g`} meta={long(s.ms)} onClick={() => setLook(s)} />)}</GlassItemGroup> : <p role="status">Loading</p>)}
      {tab === 'new' && (step === 'form' ? <GlassForm className="max-w-md" onSubmit={async (v: any) => { say('send', v); await wait(600); if (samples?.some((s) => s.no === v.no)) return { no: 'That number is taken.' }; const s: Sample = { no: v.no, kind: v.kind, ms: Number(v.time), grams: Number(v.grams), left: Number(v.time), words: [v.kind] }; setSamples((a) => [...(a ?? []), s]); setRuns((r) => [...r, { no: s.no, left: s.ms }]); setWords((q) => ({ ...q, [v.kind]: (q[v.kind] ?? 0) + 6 })); setLast(s); setStep('done') }}>
        <GlassField name="no"><GlassFieldLabel>Sample number</GlassFieldLabel><GlassMaskedInput mask={MASK} uppercase required className="w-full" onValueChange={(v, d) => say('no', v, d.text, d.complete)} /><GlassFieldError match="valueMissing">Write the number on the tube.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <GlassField name="kind"><GlassFieldLabel>Kind</GlassFieldLabel><GlassSelect defaultValue="yeast" options={[{ value: 'yeast', label: 'Yeast' }, { value: 'moss', label: 'Moss' }, { value: 'algae', label: 'Algae' }]} className="w-full" /></GlassField>
        <Grams /><GlassField name="time"><GlassFieldLabel>In the incubator for</GlassFieldLabel><GlassDurationPicker required step={5} min={5 * MIN} max={48 * 60 * MIN} units={['days', 'hours', 'minutes']} className="w-full" onValueChange={(v) => say('time', v / MIN)} /><GlassFieldHint>At most two days.</GlassFieldHint><GlassFieldError match="valueMissing">Say how long.</GlassFieldError></GlassField>
        <div className="flex items-center gap-4"><GlassFormMessage className="ps-4" /><GlassFormSubmit pendingLabel="Saving" className="ms-auto">Put it in</GlassFormSubmit></div></GlassForm>
        : <GlassResultPage autoFocus level={2} title={`${maskText(MASK, last!.no)} is in`} details={<GlassDescriptionList><GlassDescriptionItem label="Number" copy>{maskText(MASK, last!.no)}</GlassDescriptionItem><GlassDescriptionItem label="Time">{long(last!.ms)}</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction onClick={() => { setTab('samples'); setStep('form') }}>To the samples</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setStep('form')}>One more</GlassResultPageAction></>}>The timer is at the top of the page.</GlassResultPage>)}
      {tab === 'notes' && <div className="grid gap-5"><GlassTabs aria-label="Kind" options={[{ value: 'all', label: 'All' }, { value: 'few', label: 'Often' }, { value: 'none', label: 'Mine' }]} value={kind} onValueChange={setKind} /><GlassWordCloud aria-label="Words in the notes" height={260} data={Object.entries(words).filter(([, n]) => (kind === 'all' ? true : kind === 'few' ? n > 4 : false)).map(([label, value]) => ({ label, value }))} empty="No notes of yours" /><GlassButton onClick={() => setWords((q) => ({ ...q, bubbles: (q.bubbles ?? 0) + 5 }))}>Add “bubbles”</GlassButton></div>}
    </main>
    <GlassDialog open={!!look} onOpenChange={(o) => !o && setLook(null)}><GlassDialogContent><GlassDialogTitle>{look && maskText(MASK, look.no)}</GlassDialogTitle><GlassDialogDescription>Under the microscope.</GlassDialogDescription>{look && <GlassMagnifier className="aspect-square w-full" zoom={4} rest={{ x: 30, y: 30 }}><img src={slide(look.kind === 'moss' ? '#5c9e4a' : '#c06090')} alt="Cells" className="size-full object-cover" /></GlassMagnifier>}<GlassDialogFooter><GlassButton onClick={() => { const n = look!.no; setSamples((a) => a!.filter((s) => s.no !== n)); setRuns((a) => a.filter((s) => s.no !== n)); setLook(null); toast('Thrown away') }}>Throw away</GlassButton><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
function Grams() {
  const [grams, setGrams] = useState<number | null>(null)
  return <GlassField name="grams"><GlassFieldLabel>Weight, g</GlassFieldLabel><div className="flex items-center gap-2"><GlassNumberInput value={grams} onValueChange={setGrams} min={0} step={0.5} required className="min-w-0 flex-1" /><GlassPopover><GlassPopoverTrigger className="h-10 px-4">Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work out the weight"><GlassCalculator size="sm" className="w-full" defaultValue={grams ?? 0} onResult={(r) => setGrams(Math.max(0, r))} /></GlassPopoverContent></GlassPopover></div><GlassFieldError match="valueMissing">Weigh it.</GlassFieldError></GlassField>
}
