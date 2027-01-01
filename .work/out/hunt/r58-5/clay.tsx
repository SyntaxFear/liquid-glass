import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, File01Icon, Home01Icon } from '@hugeicons/core-free-icons'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer, type GlassStoryPerson } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><path fill="${b}" d="M25 70h40l-5 50H30z"/></svg>`)}`
const MAKERS: GlassStoryPerson[] = [
  { id: 'mira', name: 'Mira', stories: [{ id: 'bowl', src: pic('#e6d6c0', '#7a4a32'), alt: 'A brown bowl', caption: 'Out of the kiln', when: '3h' }, { id: 'jug', src: pic('#c8d6d2', '#2f6f6a'), alt: 'A green jug', caption: 'Celadon, second try', when: '2h' }] },
  { id: 'tomas', name: 'Tomás', stories: [{ id: 'cup', src: pic('#d9c9d6', '#54365a'), alt: 'A violet cup', when: '1h' }, { id: 'broken', src: '/nowhere.jpg', alt: 'A broken plate', when: '50m' }] },
  { id: 'you', name: 'You', stories: [] },
]
const CALM = { x: 1060, y: 30 }, PRE: Record<string, { x: number; y: number }> = { Celadon: { x: 1280, y: 80 }, Raku: { x: 980, y: 55 }, Matte: { x: 1140, y: 5 } }
const mix = ({ x, y }: { x: number; y: number }) => `hsl(${Math.round((x - 900) / 2.5)} ${20 + y / 2}% ${35 + y / 4}%)`

/** A pottery studio: what came out of the kiln as stories, a pad that mixes the glaze, the kiln, and a parcel. */
export function App() {
  const [at, setAt] = useState('studio'), [people, setPeople] = useState(MAKERS), [open, setOpen] = useState(false), [who, setWho] = useState('mira'), [seen, setSeen] = useState<string[]>([]), [want, setWant] = useState<string | null>(null), [sheet, setSheet] = useState(false)
  const [glaze, setGlaze] = useState(CALM), [kept, setKept] = useState<{ x: number; y: number }[]>([]), [heat, setHeat] = useState<number | null>(null), [kiln, setKiln] = useState(false), [away, setAway] = useState(false), [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'PT' }), [sent, setSent] = useState<null | 'pending' | 'error' | 'done'>(null), [msg, setMsg] = useState(''); const n = useRef(0), t = useRef(0)
  useEffect(() => { const a = setTimeout(() => setHeat(20), 800); return () => clearTimeout(a) }, [])
  useEffect(() => { if (!kiln) return; const i = setInterval(() => setHeat((h) => Math.min(glaze.x, (h ?? 20) + 120)), 500); return () => clearInterval(i) }, [kiln, glaze.x])
  const keep = (v: { x: number; y: number }) => { log('keep', `${v.x}/${v.y}`); setKept((k) => [...k, v]) }
  const order = async () => { setSent('pending'); await wait(900); setSent(n.current++ ? 'done' : 'error') }
  return <div className="min-h-dvh bg-[#f5f1ec] pb-32 text-neutral-900 dark:bg-[#171412] dark:text-white"><GlassToaster />
    <GlassTabBar aria-label="Studio" value={at} onValueChange={(v) => { setAt(v); scrollTo(0, 0) }} className="fixed bottom-5 left-1/2 z-30 -translate-x-1/2" items={[{ value: 'studio', label: 'Studio', icon: <HugeiconsIcon icon={Home01Icon} /> }, { value: 'glaze', label: 'Glaze', icon: <HugeiconsIcon icon={File01Icon} /> }, { value: 'kiln', label: 'Kiln', icon: <HugeiconsIcon icon={Calendar03Icon} /> }]}>
      <GlassTabBarPanel value="studio" className="mx-auto max-w-2xl px-4"><GlassPageHeader title="Studio" description={`${seen.length} seen today.`} actions={<GlassSoftButton size="lg" onClick={() => { setPeople((p) => p.map((x) => (x.id === 'you' ? { ...x, stories: [{ id: 'y' + t.current++, src: pic('#cfd8e6', mix(glaze)), alt: 'A bowl in your glaze', caption: 'Mine', when: 'now' }, ...x.stories] } : x))); toast.success('Shown to all') }}>Show mine</GlassSoftButton>} />
        <GlassStoryViewer people={people.map((p) => ({ ...p, stories: p.stories.map((s) => ({ ...s, seen: seen.includes(s.id) })) }))} open={open} onOpenChange={(o, d) => { log('open', o, d?.reason); setOpen(o) }} person={who} onPersonChange={(p) => { log('who', p); setWho(p) }} onSeen={(s) => { log('seen', s.id); setSeen((x) => (x.includes(s.id) ? x : [...x, s.id])) }} duration={4}
          actions={(p, s) => p.id === 'you' ? <GlassButton onClick={() => { const rest = p.stories.filter((x) => x.id !== s.id); setPeople((l) => l.map((x) => (x.id === 'you' ? { ...x, stories: x.stories.filter((y) => y.id !== s.id) } : x))); if (!rest.length) setOpen(false) }}>Take it back</GlassButton> : <div className="flex w-full gap-2"><form className="min-w-0 flex-1" onSubmit={async (e) => { e.preventDefault(); const f = e.currentTarget; await wait(400); if (!t.current++) return void toast.error('Not sent'); f.reset(); toast.success('Sent') }}><GlassInput name="m" required aria-label={`Write to ${p.name}`} placeholder={`Write to ${p.name}`} className="w-full" /></form><GlassButton onClick={() => { setWant(s.alt ?? ''); setOpen(false); setSheet(true) }}>Buy</GlassButton></div>} />
        <GlassItemGroup className="mt-6">{kept.map((k, i) => <GlassItem key={i} title={`Glaze ${i + 1}`} description={`${k.x} °C, ${k.y} % gloss`} onClick={() => { setGlaze(k); setAt('glaze') }} />)}</GlassItemGroup></GlassTabBarPanel>
      <GlassTabBarPanel value="glaze" className="mx-auto max-w-2xl px-4"><GlassPageHeader title="Glaze" back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setAt('studio')}>Studio</button></GlassPageHeaderBack>} /><div className="flex flex-wrap items-start gap-6"><GlassXYPad aria-label="Glaze" value={glaze} defaultValue={CALM} onValueChange={setGlaze} onValueCommit={(v) => { const was = kept; keep(v); toast(`Kept ${v.x} °C`, { id: 'kept', action: { label: 'Undo', onAction: () => { setKept(was); setGlaze(was.at(-1) ?? CALM) } } } as any) }} x={{ label: 'Heat', min: 900, max: 1300, step: 10, format: (v) => `${v} °C` }} y={{ label: 'Gloss', format: { style: 'unit', unit: 'percent' } }} /><span data-pot="" className="size-32 rounded-b-[48px] rounded-t-xl" style={{ background: mix(glaze) }} /></div>
        <GlassChipGroup aria-label="Glazes" className="mt-5">{Object.keys(PRE).map((k) => <GlassChip key={k} pressed={PRE[k].x === glaze.x && PRE[k].y === glaze.y} onPressedChange={() => setGlaze(PRE[k])}>{k}</GlassChip>)}</GlassChipGroup></GlassTabBarPanel>
      <GlassTabBarPanel value="kiln" className="mx-auto max-w-2xl px-4"><GlassPageHeader title="Kiln" /><div className="relative overflow-hidden rounded-[28px]"><GlassPanel className="grid h-[30rem] content-start gap-6 p-6"><div className="flex items-center gap-6"><GlassGauge size="lg" label="Heat" value={heat} max={1300} target={glaze.x} format={(v) => `${v}°`} showRange zones={[{ from: 0, label: 'Cold', tone: 'blue' }, { from: 600, label: 'Red', tone: 'orange' }, { from: 1200, label: 'White', tone: 'red' }]} /><div className="grid gap-3"><GlassSoftButton onClick={() => setKiln(!kiln)}>{kiln ? 'Put it out' : 'Light it'}</GlassSoftButton><GlassSoftButton onClick={() => setAway(true)}>Lock the panel</GlassSoftButton></div></div>
        <GlassHeatmap aria-label="Shelves" rows={['Top', 'Middle', 'Floor']} columns={['Left', 'Back', 'Right']} data={heat === null ? [[null, null, null], [null, null, null], [null, null, null]] : [[heat, heat - 10, heat - 5], [heat - 20, heat - 12, heat - 30], [heat - 60, heat - 44, heat - 70]]} format={(v) => `${v}°`} empty="Nothing heard" /></GlassPanel><GlassLockScreen inline locked={away} onLockedChange={(l) => { log('away', l); setAway(l) }} check={async (c) => c === '1300'} labels={{ code: 'The heat of white' }}><p className="pb-3 text-center">{heat}°</p></GlassLockScreen></div></GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet open={sheet} onOpenChange={(o) => { setSheet(o); if (!o && sent === 'done') setSent(null) }}><GlassSheetContent><GlassSheetTitle>{want}</GlassSheetTitle><GlassSheetBody>{sent ? <GlassResultPage size="md" autoFocus kind={sent} title={sent === 'pending' ? 'Asking the studio' : sent === 'error' ? 'Somebody was quicker' : 'It is yours'} details={sent === 'done' ? <GlassDescriptionList variant="bare"><GlassDescriptionItem label="To">{[address.line1, address.city].join(', ')}</GlassDescriptionItem><GlassDescriptionItem label="Glaze">{`${glaze.x} °C`}</GlassDescriptionItem></GlassDescriptionList> : undefined} actions={sent === 'pending' ? undefined : sent === 'error' ? <><GlassResultPageAction onClick={() => void order()}>Ask for a second</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setSent(null)}>Back</GlassResultPageAction></> : <GlassResultPageAction onClick={() => setSheet(false)}>Good</GlassResultPageAction>} />
      : <GlassForm className="grid gap-4" onSubmit={async (v: any) => { log('sent', JSON.stringify(v)); void order() }}><GlassAddressInput legend="Where to" name="to" required suggested={['PT', 'ES']} regions={{ ES: [{ value: 'M', label: 'Madrid' }, { value: 'B', label: 'Barcelona' }] }} value={address} onValueChange={setAddress} /><GlassField name="note"><GlassFieldLabel>In which glaze?</GlassFieldLabel><GlassXYPad showValue={false} className="h-32 w-full" defaultValue={glaze} onValueChange={setGlaze} x={{ label: 'Heat', min: 900, max: 1300, step: 10, name: 'heat' }} y={{ label: 'Gloss', name: 'gloss' }} /></GlassField><div className="flex items-center justify-end gap-3"><GlassFormMessage /><GlassButton type="reset">Start anew</GlassButton><GlassFormSubmit>Buy it</GlassFormSubmit></div></GlassForm>}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <p data-s="" className="mx-auto mt-6 max-w-2xl px-4 text-xs break-all">{JSON.stringify({ at, open, who, seen: seen.join(), want, sheet, glaze, kept: kept.length, heat: heat === null ? null : heat > 20, kiln, away, sent, c: address.country, l: address.line1, r: address.region })}</p>
  </div>
}
