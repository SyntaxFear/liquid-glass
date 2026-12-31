import { useEffect, useMemo, useState } from 'react'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselControls, GlassCarouselItem } from '@/components/liquid-glass/glass-carousel'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
type H = { id: string; name: string; area: number; price: number; town: string; country: string; lock: number }
const homes: H[] = Array.from({ length: 60 }, (_, i) => ({ id: 'h' + i, name: `House ${i + 1}`, area: 40 + ((i * 37) % 160), price: 90 + ((i * 53) % 400), town: ['Porto', 'Lisbon', 'Batumi', 'Tbilisi'][i % 4], country: i % 4 < 2 ? 'PT' : 'GE', lock: (i * 17) % 101 }))
const towns = [{ value: 'PT', label: 'Portugal', children: ['Porto', 'Lisbon'].map((v) => ({ value: v, label: v })) }, { value: 'GE', label: 'Georgia', children: ['Batumi', 'Tbilisi'].map((v) => ({ value: v, label: v })) }]
const team = [{ value: 'lia', label: 'Lia Moss', children: [{ value: 'pt', label: 'Portugal', icon: <Glyph name="plus" />, children: [{ value: 'rui', label: 'Rui Alves' }, { value: 'ana', label: 'Ana Lopes' }] }, { value: 'ge', label: 'Georgia', icon: <Glyph name="plus" />, children: [{ value: 'nino', label: 'Nino Beridze' }] }] }]
const agents = [{ value: 'rui', label: 'Rui Alves' }, { value: 'ana', label: 'Ana Lopes' }, { value: 'nino', label: 'Nino Beridze' }]
const days = (m: number) => new Date(2027, m, 0).getDate()
export function Prop() {
  const [tab, setTab] = useState('homes'), [where, setWhere] = useState<string[] | null>(null), [at, setAt] = useState<string | null>(null), [open, setOpen] = useState<H | null>(null), [list] = useState(createVirtualListController), [m, setM] = useState(1), [d, setD] = useState(31), [agent, setAgent] = useState<string | null>(null), [folds, setFolds] = useState(['lia']), [gone, setGone] = useState<string[]>([]), [err, setErr] = useState<string | null>('Your last visit ended too soon.'), [land, setLand] = useState<string | null>('GE'), [only, setOnly] = useState<string[] | undefined>(), [stage, setStage] = useState('Asked')
  const rows = useMemo(() => homes.filter((h) => !gone.includes(h.id) && (!where || h.town === where[1])), [where, gone]), i = rows.findIndex((h) => h.id === at)
  useEffect(() => { list.scrollTo(0, { align: 'start' }) }, [where, list])
  const show = (id: string) => { const h = homes.find((x) => x.id === id)!; setOpen(h) }
  return <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><main className="mx-auto grid max-w-4xl gap-4 p-4">
    <div className="flex flex-wrap items-center gap-3"><h1 className="me-auto text-xl font-semibold">Keys</h1><GlassTabs aria-label="Pages" value={tab} onValueChange={setTab} options={['homes', 'team', 'you'].map((v) => ({ value: v, label: v }))} /></div>
    <section hidden={tab !== 'homes'} className="grid gap-4"><div className="flex flex-wrap gap-3"><GlassCascader aria-label="Town" placeholder="Anywhere" search="Find a town" options={towns} value={where} onValueChange={(v) => { log('town', v); setWhere(v); setAt(null) }} /><GlassSoftButton onClick={() => { const id = rows[rows.length - 1].id; setAt(id); list.scrollTo(rows.length - 1, { align: 'center' }) }}>The last one</GlassSoftButton></div>
      <GlassScatterPlot aria-label="Price by size" data={rows} x="area" xLabel="Size" y="price" yLabel="Price" label="name" group="town" height={220} active={i < 0 ? null : i} onActiveChange={(n) => { setAt(n === null ? null : rows[n].id) }} />
      <GlassVirtualList aria-label="Homes" className="h-72" controller={list} items={rows} itemKey={(h) => h.id}>{(h) => <GlassItem title={h.name} description={`${h.town}, ${h.area} m²`} selected={h.id === at} meta={<GlassBattery value={h.lock} aria-label={`Lock of ${h.name}`} />} onClick={() => show(h.id)} />}</GlassVirtualList></section>
    <section hidden={tab !== 'team'} className="grid gap-4"><GlassCombobox aria-label="Find an agent" options={agents} value={agent} onValueChange={(v: any) => { log('agent', v); setAgent(v); const p = team[0].children.find((c) => c.children.some((x) => x.value === v)); if (p) setFolds((f) => [...new Set([...f, 'lia', p.value])]) }} /><GlassOrgChart aria-label="Team" items={team} value={agent} onValueChange={setAgent} expanded={folds} onExpandedChange={setFolds} />
      <GlassCarousel aria-label="What people say"><GlassCarouselSlides>{['Rui', 'Ana', 'Nino'].map((n, k) => <GlassCarouselItem key={n}><GlassTestimonial name={n} rating={3 + k} lines={3} href="#there">{'They opened the door before we rang, and the kettle was on. '.repeat(1 + k * 2)}</GlassTestimonial></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></section>
    <section hidden={tab !== 'you'} className="grid gap-4"><GlassPanel className="grid gap-3 p-4"><GlassSignInButtons error={err} onSignIn={async (w) => { log(w); setErr(null); await wait(500); if (w === 'mail') throw Object.assign(new Error('closed'), { name: 'AbortError' }); toast('In') }}><GlassSignInButton value="mail" icon={<Glyph name="plus" />}>With mail</GlassSignInButton><GlassSignInButton value="key" icon={<Glyph name="check" />}>With a key</GlassSignInButton></GlassSignInButtons>
      <GlassForm onSubmit={async (v) => { log('you', JSON.stringify(v)); await wait(300) }} className="grid gap-3"><GlassField name="land"><GlassFieldLabel>You live in</GlassFieldLabel><GlassCountryPicker value={land} onValueChange={(v) => { log('land', v); setLand(v) }} countries={only} required /><GlassFieldError match="valueMissing">Where?</GlassFieldError></GlassField><GlassField name="light"><GlassFieldLabel>The light you like</GlassFieldLabel><GlassXYPad x={{ label: 'Warm', name: 'warm' }} y={{ label: 'Bright', name: 'bright' }} defaultValue={{ x: 30, y: 70 }} /></GlassField><GlassFormMessage /><div className="flex gap-2"><GlassFormSubmit>Keep</GlassFormSubmit><GlassFormReset>Reset</GlassFormReset><GlassSoftButton type="button" onClick={() => setOnly(['PT', 'ES'])}>Only near</GlassSoftButton></div></GlassForm></GlassPanel></section>
  </main><footer className="p-6"><GlassLanguageSwitcher variant="plain" languages={[{ value: 'en', href: '#en' }, { value: 'pt', href: '#pt' }, { value: 'tr', href: '#tr' }]} side="top" onValueChange={(v) => log('lang', v)} /></footer>
    <GlassSheet open={!!open} onOpenChange={(o) => { if (!o) setOpen(null) }}><GlassSheetContent><GlassSheetTitle>{open?.name}</GlassSheetTitle><GlassSheetBody><div className="grid gap-4">
      <a href="#photo" onClick={() => log('photo')}><GlassTiltCard variant="bare" className="w-full"><div className="relative h-40 overflow-hidden rounded-[24px] bg-[#2d5fa0] p-4 text-white"><GlassTiltLayer depth={-10} className="absolute -inset-4 bg-[#2d5fa0]"><span /></GlassTiltLayer><GlassTiltLayer>{open?.town}</GlassTiltLayer></div></GlassTiltCard></a>
      <GlassFlowDiagram aria-label="How it goes" orientation="horizontal" data={[{ from: 'Asked', to: 'Seen' }, { from: 'Seen', to: 'Offer' }, { from: 'Offer', to: 'Yours', label: 'Yes' }, { from: 'Offer', to: 'Seen', label: 'No' }]} active={stage} onActiveChange={() => {}} />
      <GlassWheelPicker aria-label="Come on" className="w-full"><GlassWheel aria-label="Month" options={Array.from({ length: 12 }, (_, k) => ({ value: k + 1, label: new Date(2027, k, 1).toLocaleString('en', { month: 'long' }) }))} value={m} onValueChange={(v) => { log('m', v); setM(+v!); setD((x) => Math.min(x, days(+v!))) }} loop /><GlassWheel aria-label="Day" options={Array.from({ length: days(m) }, (_, k) => k + 1)} value={d} onValueChange={(v) => { log('d', v); setD(+v!) }} loop /></GlassWheelPicker>
      <div className="flex flex-wrap gap-2"><GlassSoftButton onClick={() => { log('visit', m, d); setStage('Seen'); toast(`See you on ${d}.${m}.`) }}>Come and see</GlassSoftButton><GlassHoldButton variant="soft" onConfirm={() => { const id = open!.id; setGone((g) => [...g, id]); setOpen(null); toast('Hidden', { action: { label: 'Undo', onAction: () => setGone((g) => g.filter((x) => x !== id)) } }) }}>Hold to hide</GlassHoldButton></div></div></GlassSheetBody></GlassSheetContent></GlassSheet><GlassToaster /></div>
}
