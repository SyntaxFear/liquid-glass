import { useRef } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassFooter } from '@/components/liquid-glass/glass-footer'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
export const All = () => {
  const d = useRef<HTMLDivElement>(null), i = useRef<HTMLInputElement>(null), f = useRef<HTMLElement>(null)
  const p = (n: string) => ({ id: n, className: 'mine', style: { opacity: 0.9 }, 'data-mine': n, 'aria-label': `L ${n}` })
  return <div className="grid gap-2">
    <GlassBrowserTabs {...p('tabs')} ref={d} defaultItems={[{ value: 'a', label: 'A' }]} />
    <GlassCallControls {...p('calls')}><GlassCallControl {...p('mic')} kind="microphone" /><GlassCallAction {...p('leave')} /></GlassCallControls>
    <GlassCardInput {...p('card')} ref={i} />
    <GlassCascader {...p('casc')} ref={d} options={[{ value: 'a', label: 'A' }]} />
    <GlassDock {...p('dock')} ref={d}><GlassDockItem label="x" id="item" data-mine="item" className="mine" style={{ opacity: 0.9 }} /></GlassDock>
    <GlassDrawingCanvas {...p('draw')} />
    <GlassFlipClock {...p('clock')} ref={d} />
    <GlassFooter {...p('foot')} ref={f} />
    <GlassGauge {...p('gauge')} ref={d} value={3} />
    <GlassProductCard {...p('shop')} title="x" />
    <GlassSankeyChart {...p('sankey')} data={[{ from: 'a', to: 'b', value: 1 }]} />
    <GlassTestimonial {...p('said')} ref={f} name="x">y</GlassTestimonial>
    <GlassTreeTable {...p('tree')} columns={[{ accessor: 'name', header: 'N' }]} data={[{ id: 1, name: 'x' }]} />
    <GlassWheelPicker {...p('wheel')} ref={d} options={[1, 2]} onValueChange={(v) => v.toFixed()} />
    <GlassBackToTop {...p('top')} />
  </div>
}
export const wrong = () => <>
  {/* @ts-expect-error */}
  <GlassGauge value="3" />
  {/* @ts-expect-error */}
  <GlassWheelPicker options={['a']} value={3} onValueChange={(v: number) => v} />
  {/* @ts-expect-error */}
  <GlassTreeTable columns={[{ accessor: 'nome', header: 'N' }]} data={[{ id: 1, name: 'x' }]} />
  {/* @ts-expect-error */}
  <GlassProductCard title="x" price="24.50" />
  {/* @ts-expect-error */}
  <GlassFlipClock size="xl" />
  {/* @ts-expect-error */}
  <GlassCascader options={[{ value: 1, label: 'A' }]} />
</>
