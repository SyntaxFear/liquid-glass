import { useEffect, useState } from 'react'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v?: unknown) => void (w[name] = [...(w[name] ?? []), v ?? 1])
const files = (n: number) => Array.from({ length: n }, (_, i) => ({ value: `f${i}`, label: `File number ${i}` }))
/** The open files come from storage a moment later. */
export const Restored = () => { const [f, set] = useState<ReturnType<typeof files>>([]); useEffect(() => { const t = setTimeout(() => set(files(20)), 400); return () => clearTimeout(t) }, []); return <div className="w-[600px]"><GlassBrowserTabs aria-label="Files" items={f} onItemsChange={(n) => set(n)} value="f17" onValueChange={() => {}} /></div> }
export const HiddenTabs = () => { const [on, set] = useState(false); return <div className="w-[600px]"><GlassButton onClick={() => set(!on)}>Show</GlassButton><div hidden={!on}><GlassBrowserTabs aria-label="Files" defaultItems={files(20)} defaultValue="f17" /></div></div> }
export const Narrower = () => { const [n, set] = useState(1900); return <div><GlassButton onClick={() => set(600)}>Narrow</GlassButton><div style={{ width: n }}><GlassBrowserTabs aria-label="Files" defaultItems={files(12)} defaultValue="f11" /></div></div> }
/** Asked before it closes. */
export const Asked = () => { const [ask, set] = useState<((yes: boolean) => void) | null>(null); return <><GlassBrowserTabs aria-label="Files" defaultItems={files(4)} defaultValue="f1" onClose={() => new Promise<boolean>((d) => set(() => (y: boolean) => { set(null); d(y) }))} /><GlassDialog open={!!ask} onOpenChange={(o) => !o && ask?.(false)}><GlassDialogContent><GlassDialogTitle>Close it?</GlassDialogTitle><GlassButton onClick={() => ask?.(true)}>Discard</GlassButton></GlassDialogContent></GlassDialog></> }
export const Hidden = () => { const [on, set] = useState(false); return <div className="w-[600px]"><GlassButton onClick={() => set(!on)}>Show</GlassButton><div hidden={!on}>
  <GlassDock aria-label="Apps"><GlassDockItem label="A" icon={<b>A</b>} /><GlassDockItem label="B" icon={<b>B</b>} /></GlassDock>
  <GlassSankeyChart aria-label="M" data={[{ from: 'a', to: 'b', value: 3 }, { from: 'a', to: 'c', value: 2 }]} />
  <GlassGauge label="G" value={40} /><GlassDrawingCanvas />
  <GlassTreeTable aria-label="T" columns={[{ accessor: 'name', header: 'Name' }]} data={[{ id: 1, name: 'x', children: [{ id: 2, name: 'y' }] }]} />
</div></div> }
const odd = [NaN, Infinity, -5, 0, 1e15, 0.0000012]
export const Odd = () => <div className="grid w-60 gap-3">{odd.map((v, i) => <GlassGauge key={i} label={'Donaudampfschifffahrtsgesellschaftskapitaen'} value={v} showRange />)}<GlassSankeyChart aria-label="M" data={[{ from: 'Donaudampfschifffahrtsgesellschaftskapitaen', to: '日本語の長い商品名がここに入りますとても長い', value: 1e12 }, { from: 'b', to: 'b', value: 3 }, { from: '😀', to: 'b', value: 0.5 }, { from: '😀', to: 'b', value: -2 }, { from: 'x', to: 'y', value: null }]} /><GlassWheelPicker aria-label="W" options={['Donaudampfschifffahrtsgesellschaftskapitaen', '😀', '日本語', 'same', 'same']} name="w" /><GlassCascader aria-label="C" className="w-full" options={[{ value: '', label: 'Empty value' }, { value: 'a"b', label: 'q', children: [{ value: 'a"b', label: 'deep' }] }]} onValueChange={log('c')} /></div>
/** All in a dialog. */
export const Inner = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><GlassWheelPicker aria-label="W" options={['a', 'b', 'c']} /><GlassDock aria-label="D"><GlassDockItem label="One" icon={<b>1</b>} /></GlassDock><GlassBrowserTabs aria-label="Files" defaultItems={files(3)} /><GlassDrawingCanvas /><GlassSankeyChart aria-label="M" data={[{ from: 'a', to: 'b', value: 3 }]} /></GlassDialogContent></GlassDialog>
