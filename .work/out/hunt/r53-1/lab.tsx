import { useEffect, useMemo, useState } from 'react'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
type M = { id: number; name: string; heat: number | null; growth: number; dish: string; mass: number }
const first: M[] = Array.from({ length: 24 }, (_, i) => ({ id: i + 1, name: `Dish ${i + 1}`, heat: i === 5 ? null : 12 + ((i * 7) % 24), growth: Math.round(40 + 30 * Math.sin(i) + i), dish: ['Yeast', 'Mould', 'Algae'][i % 3], mass: 5 + (i % 7) * 4 }))
const staff = [{ value: 'awa', label: 'Awa Diop', description: 'Leads', children: [{ value: 'bench', label: 'Bench', icon: <Glyph name="plus" />, children: [{ value: 'jun', label: 'Jun Sato' }, { value: 'eva', label: 'Eva Horn', disabled: true }] }, { value: 'free', label: 'A free post', icon: <Glyph name="plus" /> }] }]
export function Lab() {
  const [page, setPage] = useState('plot'), [me, setMe] = useState<string | null>(null), [all, setAll] = useState<M[] | null>(null), [kind, setKind] = useState('all'), [at, setAt] = useState<number | null>(null), [list] = useState(createVirtualListController)
  const [stage, setStage] = useState({ x: 25, y: 50 }), [set, setSet] = useState({ x: 25, y: 50 }), [charge, setCharge] = useState(3), [on, setOn] = useState(false), [step, setStep] = useState(0), [who, setWho] = useState(false), [owner, setOwner] = useState<string | null>(null), [heat, setHeat] = useState(20), [shelf, setShelf] = useState<string[] | null>(['cold', 'a'])
  useEffect(() => { if (!me) return; const t = setTimeout(() => setAll(first), 800); return () => clearTimeout(t) }, [me])
  useEffect(() => { if (!on) return; const t = setInterval(() => setCharge((c) => Math.min(24, c + 3)), 400); return () => clearInterval(t) }, [on])
  const rows = useMemo(() => (all ?? []).filter((m) => kind === 'all' || m.dish === kind), [all, kind])
  const plan = ['Take a dish', 'Set the stage', 'Look', 'Write down']
  if (!me) return <div className="grid min-h-screen place-items-center bg-white p-6 text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><div className="grid w-full max-w-md gap-5"><GlassTiltCard className="w-full p-6"><GlassTiltLayer depth={30}><h1 className="text-2xl font-semibold">North Bench</h1></GlassTiltLayer><p>Twenty four dishes and a lamp</p></GlassTiltCard><GlassSignInButtons variant="glass" layout="row" size="md" last="card" onSignIn={async (w) => { log(w); await wait(500); setMe(w) }}><GlassSignInButton value="card" icon={<Glyph name="check" />}>Card</GlassSignInButton><GlassSignInButton value="code" icon={<Glyph name="plus" />}>Code</GlassSignInButton></GlassSignInButtons><GlassTestimonial variant="plate" name="Eva Horn" rating={5}>I found my mould again.</GlassTestimonial></div></div>
  return <div className="min-h-screen bg-white pb-28 text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><main className="mx-auto grid max-w-4xl gap-4 p-4">
    <div className="flex flex-wrap items-center gap-3"><h1 className="me-auto text-xl font-semibold">North Bench</h1><GlassBattery value={charge} max={24} charging={on} label="Lamp" /><GlassSoftButton onClick={() => setOn(!on)}>{on ? 'Unplug' : 'Plug in'}</GlassSoftButton><GlassButton onClick={() => setWho(true)}>{owner ? `For ${owner}` : 'For whom'}</GlassButton></div>
    {page === 'plot' && <><div className="flex flex-wrap items-center gap-3"><GlassTabs aria-label="What grows" value={kind} onValueChange={(k) => { setKind(k); setAt(null) }} options={['all', 'Yeast', 'Mould', 'Algae'].map((v) => ({ value: v, label: v }))} /></div>
      <GlassPanel className="p-4"><GlassScatterPlot aria-label="Growth by heat" data={rows} x="heat" xLabel="Heat" xFormat={(v) => `${v}°`} y="growth" yLabel="Growth" size="mass" sizeLabel="Mass" label="name" group="dish" groups={[{ key: 'Yeast' }, { key: 'Mould' }, { key: 'Algae' }]} active={at} onActiveChange={(i) => { log('at', i); setAt(i); if (i !== null) list.scrollTo(i, { align: 'nearest' }) }} empty={all ? 'None' : 'On their way'} /></GlassPanel>
      <GlassVirtualList aria-label="Dishes" className="h-56" controller={list} items={rows} itemKey={(m) => m.id}>{(m, i) => <GlassItem title={m.name} description={m.dish} meta={m.heat === null ? 'no heat' : `${m.heat}°`} selected={i === at} onClick={() => { setAt(i); setPage('stage') }} actions={<GlassHoldButton variant="soft" size="sm" iconOnly icon={<Glyph name="cross" />} onConfirm={() => { const old = all; setAll((a) => a!.filter((x) => x.id !== m.id)); setAt(null); toast(`${m.name} thrown out`, { action: { label: 'Undo', onAction: () => setAll(old) } }) }}>{`Hold to throw out ${m.name}`}</GlassHoldButton>} />}</GlassVirtualList></>}
    {page === 'stage' && <div className="grid gap-4 sm:grid-cols-2"><GlassPanel className="grid justify-items-center gap-3 p-4"><b>{at === null ? 'No dish' : rows[at]?.name}</b><GlassXYPad aria-label="Stage" x={{ label: 'Across', max: 50, format: (v) => `${v} mm` }} y={{ label: 'Up', max: 100 }} value={stage} defaultValue={{ x: 25, y: 50 }} onValueChange={setStage} onValueCommit={(v) => { log('commit', v); setSet(v) }} disabled={at === null} /><div className="flex gap-2"><GlassSoftButton onClick={() => { setStage({ x: 0, y: 0 }); setSet({ x: 0, y: 0 }) }}>To the corner</GlassSoftButton><GlassPopover><GlassPopoverTrigger>{heat}°</GlassPopoverTrigger><GlassPopoverContent className="w-64"><GlassPopoverTitle>Heat</GlassPopoverTitle><GlassWheelPicker aria-label="Heat" unit="°C" className="w-full" options={Array.from({ length: 41 }, (_, i) => i)} value={heat} onValueChange={(h) => { log('heat', h); setHeat(+h!) }} /></GlassPopoverContent></GlassPopover></div><p>Saved at {set.x}, {set.y}</p></GlassPanel>
      <GlassPanel className="grid content-start gap-3 p-4"><GlassCascader aria-label="Shelf" className="w-full" anyLevel value={shelf} onValueChange={(v) => { log('shelf', v); setShelf(v) }} options={[{ value: 'cold', label: 'Cold room', children: [{ value: 'a', label: 'Shelf A', children: [{ value: '1', label: 'Tray 1' }, { value: '2', label: 'Tray 2' }] }, { value: 'b', label: 'Shelf B' }] }, { value: 'warm', label: 'Warm room', children: [] }]} loadChildren={async () => { await wait(400); return [] }} /><GlassTestimonial name="Jun Sato" avatar={null} lines={2}>The third dish smells of apples and I would like somebody who knows apples to come and tell me whether it should, since it did not do so last week when we moved it.</GlassTestimonial></GlassPanel></div>}
    {page === 'plan' && <><GlassFlowDiagram aria-label="A look" orientation="horizontal" data={[...plan.slice(1).map((to, i) => ({ from: plan[i], to })), { from: 'Write down', to: 'Take a dish', label: 'More' }, { from: 'Write down', to: 'Done', label: 'Enough' }]} active={plan[step]} onActiveChange={(v) => { log('plan', v) }} /><div className="flex gap-2"><GlassSoftButton disabled={!step} onClick={() => setStep(step - 1)}>Back</GlassSoftButton><GlassSoftButton onClick={() => setStep((step + 1) % 4)}>Next</GlassSoftButton></div></>}
  </main>
    <div className="fixed inset-x-0 bottom-5 flex justify-center"><GlassTabBar aria-label="Pages" value={page} onValueChange={(v: any) => setPage(v)} items={[{ value: 'plot', label: 'Plot', icon: <Glyph name="plus" /> }, { value: 'stage', label: 'Stage', icon: <Glyph name="check" /> }, { value: 'plan', label: 'Plan', icon: <Glyph name="cross" /> }]} /></div>
    <GlassDialog open={who} onOpenChange={setWho}><GlassDialogContent className="w-[36rem]"><GlassDialogTitle>For whom</GlassDialogTitle><GlassOrgChart className="mt-4" aria-label="People" items={staff} value={owner} defaultExpanded={['awa']} onValueChange={(v) => { log('owner', v); setOwner(v) }} /></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
