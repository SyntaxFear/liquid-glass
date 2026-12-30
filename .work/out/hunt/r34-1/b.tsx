import { useState } from 'react'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const w = (typeof window === 'undefined' ? {} : window) as any
w.said = []
const say = (k: string) => (...a: any[]) => void w.said.push([k, ...a])
const pics = (n: number, wide = 80, tall = 80) => Array.from({ length: n }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${tall}"><rect width="100%" height="100%" fill="hsl(${(i * 360) / n} 80% 50%)"/></svg>`)}`)
const P36 = pics(36), P24 = pics(24, 160, 80)
export const ViUsage = () => <GlassViewer360 alt="A chair of oak" images={P36} onValueChange={say('v')} onValueCommit={say('c')} />
export function ViKept() {
  const [a, set] = useState(45)
  return <div className="w-80"><GlassViewer360 alt="truck" images={P36} ratio={4 / 3} autoPlay duration={12} value={a} onValueChange={(v) => (say('v')(v), set(v))} onValueCommit={say('c')} />
    {[0, 90, 180].map((s) => <GlassSoftButton key={s} aria-pressed={a === s} onClick={() => (say('press')(s), set(s))}>{`to ${s}`}</GlassSoftButton>)}<output>{a}</output></div>
}
export function ViSide() {
  const [a, set] = useState(350)
  return <div className="w-80"><GlassViewer360 alt="truck" images={P36} value={a} onValueChange={(v) => (say('v')(v), set(v))} onValueCommit={say('c')} />
    <button onClick={() => set(20)}>go</button><output>{a}</output></div>
}
export const ViProps = () => <div className="flex flex-wrap gap-4">
  <GlassViewer360 id="cover" className="w-60" alt="c" images={P24} fit="cover" ratio="1/1" ring={false} label="Drehen" locale="de" defaultValue={90} />
  <GlassViewer360 id="contain" className="w-60" alt="d" images={P24} ratio={1} playLabel="Los" pauseLabel="Halt" />
  <GlassViewer360 id="off" className="w-60" alt="e" images={P24} disabled autoPlay onValueChange={say('off')} />
  <GlassViewer360 id="tall" className="h-60 w-60" alt="f" images={P24} />
  <GlassViewer360 id="fast" className="w-60" alt="g" images={P24} autoPlay duration={2} onValueChange={(v) => say('fast')(v, performance.now())} />
</div>
const Svg = () => <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" /></svg>
export const DkUsage = () => <main style={{ height: 1500 }}>
  <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
    <GlassDockItem label="Mail" icon={<Svg />} badge={3} running onSelect={() => say('mail')()} />
    <GlassDockItem label="Notes" icon={<Svg />} onSelect={() => new Promise((d) => setTimeout(d, 900))} />
    <GlassDockItem label="Off" icon={<Svg />} disabled onSelect={say('off')} />
    <GlassDockSeparator />
    <GlassDockItem label="Help" icon={<Svg />} asChild><a href="#help" /></GlassDockItem>
  </GlassDock></main>
export const DkProps = () => <div className="flex flex-col gap-10 p-10">
  {(['sm', 'md', 'lg'] as const).map((s) => <GlassDock key={s} size={s} aria-label={s} data-x={s} magnify={s !== 'md'}><GlassDockItem label="A" icon={<Svg />} badge="New" badgeLabel="something new" running runningLabel="läuft" /><GlassDockItem label="B" icon={<Svg />} badge={120} badgeLabel={(n) => `${n} Neue`} /><GlassDockItem label="C" icon={<Svg />} badge={0} /><GlassDockItem label="D" className="mine" data-y="1"><img alt="" src={P36[0]} /></GlassDockItem></GlassDock>)}
  <GlassDock aria-label="none">{null}{false}</GlassDock></div>
export const DkClip = () => <div className="flex justify-center overflow-hidden rounded-3xl bg-sky-300 px-10 pt-6 pb-2" id="clip"><GlassDock aria-label="c">{[1, 2, 3].map((i) => <GlassDockItem key={i} label={`i${i}`} color="#1e6ef4" icon={<Svg />} badge={i} />)}</GlassDock></div>
export const FlUsage = () => <GlassFlowDiagram aria-label="An order" onActiveChange={say('a')} data={[{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]} />
export const FlProps = () => <div className="flex flex-col gap-4"><GlassFlowDiagram id="p1" className="w-96" aria-label="P" stepLabel="Schritt" leadsToLabel="Führt zu" descriptionLabel="Beschreibung" defaultActive="a" nodes={[{ id: 'a', label: 'Anfang', description: 'Hier geht es los', kind: 'choice', tone: 'red' }, { id: 'z', label: 'Allein', tone: 'orange' }]} data={[{ from: 'a', to: 'b', label: 'x' }, { from: 'a', to: 'b', label: 'y' }]} /><GlassFlowDiagram id="p2" data={[]} /><GlassFlowDiagram id="p3" data={[]} empty="Leer" /></div>
