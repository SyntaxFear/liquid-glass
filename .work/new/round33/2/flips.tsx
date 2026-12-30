import { useState, type ReactNode } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassColorPanel } from '@/components/liquid-glass/glass-color-picker'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
const w = window as any
const flat = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="rgb(${i * 20},100,200)"/></svg>`)}`
const Range = () => { const [v, set] = useState(40); return <RangeSlider value={v} onChange={set} aria-label="Loud" /> }
const Sw = () => { const [v, set] = useState(false); return <Switch label="Wind" checked={v} onChange={set} /> }
const Ch = () => { const [v, set] = useState(false); return <Checkbox label="Wind" checked={v} onChange={set} /> }
export const ON: Record<string, () => ReactNode> = {
  range: () => <Range />, switch: () => <Sw />, checkbox: () => <Ch />,
  equalizer: () => <GlassEqualizer aria-label="E" className="w-full" />,
  viewer: () => <GlassViewer360 alt="A" images={Array.from({ length: 12 }, (_, i) => flat(i))} />,
  knob: () => <GlassKnob aria-label="K" defaultValue={40} />,
  xy: () => <GlassXYPad aria-label="X" className="w-full" />,
  joystick: () => <GlassJoystick aria-label="J" />,
  colour: () => <GlassColorPanel aria-label="C" />,
  gradient: () => <GlassGradientPanel aria-label="G" />,
  signature: () => <GlassSignaturePad aria-label="S" />,
  drawing: () => <GlassDrawingCanvas aria-label="D" />,
  compare: () => <GlassCompareSlider aria-label="C" before={<div className="h-40 bg-red-300" />} after={<div className="h-40 bg-blue-300" />} />,
  rating: () => <GlassRating aria-label="R" defaultValue={2} />,
  wheel: () => <GlassWheelPicker aria-label="W" options={['a', 'b', 'c', 'd']} />,
  map: () => <GlassMap className="h-60" />,
  seats: () => <GlassSeatPicker rows={[{ label: 'A', seats: ['A1', 'A2'] }]} />,
  tree: () => <GlassTreeTable columns={[{ accessor: 'name', header: 'N' }] as any} data={[{ id: 'a', name: 'Alpha', children: [{ id: 'b', name: 'Beta' }] }] as any[]} />,
  audio: () => <GlassAudioPlayer src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=" title="Song" duration={90} />,
  slide: () => <GlassSlideToConfirm className="max-w-64" onConfirm={() => {}}>Slide</GlassSlideToConfirm>,
  select: () => <GlassSelect aria-label="Sel" options={[{ value: 'a', label: 'Aa' }, { value: 'b', label: 'Bb' }] as any} />,
}
export function Rig() {
  const [k, set] = useState('')
  w.rig = set; w.kinds = Object.keys(ON); w.flips ??= []
  return <div className="p-10 text-neutral-900 dark:text-white">{k && <GlassFlipCard key={k} aria-label="Card" className="w-96 p-5" front={<div className="pt-10"><div id="it">{ON[k]()}</div></div>} back={<p>Back</p>} onFlippedChange={(f) => w.flips.push(f)} />}</div>
}
