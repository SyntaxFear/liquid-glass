import { useState } from 'react'
import { nodes, ways, P } from './parts'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const Sw = () => { const [c, set] = useState(false); return <Switch label="Show" checked={c} onChange={(v) => { set(v); log('sw' + v) }} /> }
import { Glyph } from '@/components/liquid-glass/glass-parts'
const log = (s: string) => ((window as any).log ??= []).push(s)
export const Flow = () => <main className="p-6 max-w-lg"><GlassFlowDiagram aria-label="F" nodes={nodes} data={ways} onActiveChange={(a) => log(String(a))} />
  <div id="odd"><GlassFlowDiagram aria-label="G" nodes={[{ id: 'a', label: 'Donaudampfschifffahrtsgesellschaft', icon: <Glyph name="check" />, tone: 'green' }, { id: 'b', icon: null, label: '' }, { id: 'c', icon: <img alt="" src="data:," width={40} height={40} /> }]} data={[{ from: 'a', to: 'b', label: 'Rechtsschutzversicherungsgesellschaften' }, { from: 'a', to: 'c', label: '0' }]} /></div>
  <GlassFlowDiagram aria-label="E" data={[]} empty={<GlassButton onClick={() => log('new')}>Add a step</GlassButton>} /><GlassFlowDiagram aria-label="E2" data={[]} empty={null} /></main>
export const Hold = () => <main className="grid justify-items-start gap-6 p-6">
  <div className="flex gap-1"><GlassHoldButton duration={400} resetAfter={200} icon={<Glyph name="trash" />} onConfirm={() => log('one')}>One</GlassHoldButton><GlassHoldButton duration={400} resetAfter={200} variant="soft" onConfirm={() => log('two')}>Two</GlassHoldButton><GlassHoldButton duration={400} resetAfter={200} iconOnly icon={<Glyph name="trash" />} onConfirm={() => log('three')}>Three</GlassHoldButton></div>
  <GlassHoldButton icon={null} duration={400} onConfirm={() => log('w')} className="w-40">Donaudampfschifffahrtsgesellschaft löschen</GlassHoldButton><GlassHoldButton iconOnly duration={400} onConfirm={() => {}}>No icon</GlassHoldButton></main>
export const Testi = () => <main className="grid w-[340px] gap-4 p-4">
  <GlassTestimonial name="Ana" avatar={<GlassSoftButton iconOnly aria-label="Play" onClick={() => log('play')}><Glyph name="check" /></GlassSoftButton>} description={<a href="#firm" onClick={() => log('firm')}>Her firm</a>} trailing={<Sw />} href="#ana" lines={2}>We were open again <a href="#noon" onClick={() => log('noon')}>by noon</a>. And then a long text that goes on and on for some lines so that it must be cut, with a <a href="#end" onClick={() => log('end')}>link at the end</a>.</GlassTestimonial>
  <GlassTestimonial name="Donaudampfschifffahrtsgesellschaftskapitänswitwe" avatar={null} description={0} trailing="" rating={0}>Donaudampfschifffahrtsgesellschaftskapitänswitwenrente</GlassTestimonial>
  <GlassTestimonial name="" description="" trailing={<GlassSoftButton onClick={() => log('t')}>Translate this quote</GlassSoftButton>} avatar={undefined} lines={0}>Short</GlassTestimonial></main>
export const World = () => { const [c, set] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Tokyo', name: 'Donaudampfschifffahrtsgesellschaft' }, { timeZone: 'Asia/Kolkata', name: '' }]); return <main className="w-[340px] p-4"><GlassWorldClock cities={c} onRemove={(x) => { log('rm ' + x.timeZone); set((a) => a.filter((y) => y !== x)) }} /><div className="pt-4"><GlassWorldClock cities={[]} emptyLabel="" /></div><div className="pt-4 text-center">{P.world()}</div></main> }
