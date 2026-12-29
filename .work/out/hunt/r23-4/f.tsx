import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { quiet } from './a'
const w = globalThis as any
const say = (x: unknown) => { (w.said ??= []).push(x) }
function late<T>(first: T, name: string) { const [v, set] = useState(first); return [v, (x: T) => { say(`${name} ${x}`); setTimeout(() => set(() => x), 250) }] as const }
const TEXT = Array.from({ length: 300 }, (_, i) => `const line${i} = ${i}`).join('\n')
export const Page = () => <><textarea aria-label="plain" defaultValue={TEXT} style={{ height: 400, width: 400 }} /><GlassCodeEditor aria-label="Code" lang="ts" defaultValue={TEXT} /></>
const D = Array.from({ length: 10 }, (_, i) => ({ a: i, b: i % 4, n: `n${i}` }))
export const Late = () => { const [act, setAct] = late<number | null>(null, 'act'), [per, setPer] = late('b', 'per'), [open, setOpen] = late(false, 'open'), [ic, setIc] = late<string | null>(null, 'ic'), [io, setIo] = late(false, 'io'), [done, setDone] = late<string[]>([], 'done'); return <div className="flex flex-col gap-4">
  <GlassScatterPlot aria-label="S" data={D} x="a" y="b" label="n" active={act} onActiveChange={setAct} />
  <GlassPricingTable periods={['a', 'b', 'c', 'd'].map((value) => ({ value, label: 'Per ' + value }))} period={per} onPeriodChange={setPer} plans={[{ value: 'x', title: 'X', price: { a: 1, b: 2, c: 3, d: 4 } }]} />
  <GlassHotspots aria-label="B"><svg viewBox="0 0 600 200" className="block w-full"><rect width="600" height="200" fill="#9cc" /></svg><GlassHotspot x={50} y={20} label="Sail" open={open} onOpenChange={(o) => setOpen(o)}>Card</GlassHotspot></GlassHotspots>
  <GlassIconPicker aria-label="Icon" icons={['sun', 'moon', 'star'].map((name) => ({ name, icon: <i>{name[0]}</i> }))} value={ic} onValueChange={setIc} open={io} onOpenChange={setIo} />
  <GlassOnboardingChecklist title="T" value={done} onValueChange={setDone} steps={['p', 'q', 'r', 's'].map((value) => ({ value, label: 'Step ' + value, description: 'D' }))} /></div> }
export const Linked = () => <GlassBentoGrid columns={4}>{([[2, 2, 'plain'], [1, 1, 'b']] as const).map(([a, d, t], i) => <GlassBentoTile key={i} across={a} down={d} media={<img src="/x.svg" alt="" />} title={<h3><a href={'#' + t} className="after:absolute after:inset-0">{t}</a></h3>} />)}</GlassBentoGrid>
export const LinkedGlass = () => <GlassBentoGrid variant="glass" columns={4}><GlassBentoTile title={<h3><a href="#g" className="after:absolute after:inset-0">g</a></h3>} description="x">y</GlassBentoTile></GlassBentoGrid>
export const Expired = () => { const [n, set] = useState(0); w.refetch = () => set((x) => x + 1); return <GlassPlaylist tracks={['a', 'b'].map((id, i) => ({ id, title: `Song ${id}`, src: n ? quiet(20, i) : 'data:audio/wav;base64,AAAA', duration: 20 }))} /> }
/** The list comes, then an error leaves it empty, then it is there again, always the same address. */
export const Comes = () => { const [on, set] = useState(false); w.on = set; return <GlassPlaylist tracks={on ? ['a', 'b'].map((id, i) => ({ id, title: `Song ${id}`, src: quiet(20, i), duration: 20 })) : []} /> }
