import { useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassFollowButton, createToggleController } from '@/components/liquid-glass/glass-follow-button'
export { default as Bat } from '@/docs/demos/glass-battery-basic'
export { default as Dev } from '@/docs/demos/glass-battery-devices'
export { default as Scales } from '@/docs/demos/glass-gauge-scales'
export { default as Many } from '@/docs/demos/glass-gauge-many'
export { default as GaugeB } from '@/docs/demos/glass-gauge-basic'
export { default as People } from '@/docs/demos/glass-follow-button-people'
export { default as Words } from '@/docs/demos/glass-follow-button-words'
const w = globalThis as any
export function Batteries() { const [v, set] = useState<any>(64); w.setB = set; return <div className="flex w-96 flex-col items-start gap-4">
  <GlassBattery value={80} aria-label="a" id="b1" data-x="" className="flex-row-reverse" /><GlassBattery size="lg" value={v} charging label="Phone" /><GlassBattery value={0.12} max={1} label="This laptop" size="md" /><GlassBattery value={null} aria-label="d" />
  <GlassBattery value={20} aria-label="e" /><GlassBattery value={21} aria-label="f" /><GlassBattery value={1} low={0} aria-label="g" color="rebeccapurple" /><GlassBattery value={5} charging aria-label="h" /><GlassBattery value={40} low={50} aria-label="i" lowLabel="Schwach" showValue={false} />
  <GlassBattery value={5} aria-label="j" format={(x) => `${x} Wh`} /><GlassBattery value={undefined} emptyLabel="Leer" aria-label="k" /><GlassBattery value={50} aria-label="l" locale="tr" tube={false} size="lg" /><GlassBattery value={-4} aria-label="m" /><GlassBattery value={140} aria-label="n" /></div> }
const zones = [{ from: 0, label: 'Normal', tone: 'green' as const }, { from: 60, label: 'Busy', tone: 'orange' as const }, { from: 85, label: 'Too much', tone: 'red' as const }]
export function Gauges() { const [v, set] = useState<any>(71); w.setG = set; return <div className="flex w-[700px] flex-wrap gap-4">
  <GlassGauge label="Processor" value={v} format={(x) => `${x}%`} zones={zones} target={80} /><GlassGauge aria-label="b" min={-20} max={40} value={-6} format={{ style: 'unit', unit: 'celsius' }} showRange size="lg" id="g2" /><GlassGauge aria-label="c" value={null} size="sm" zones={zones} />
  <GlassGauge aria-label="d" value={130} showRange target={30} targetLabel="Ziel" /><GlassGauge aria-label="e" min={50} max={250} value={150} format={{ style: 'percent' }} color="tomato" tube={false} /><GlassGauge aria-label="f" value={5}><b>mid</b></GlassGauge><GlassGauge aria-label="g" value={5} showValue={false} locale="de" /><GlassGauge aria-label="h" value={1234.5} max={5000} locale="de" /><GlassGauge aria-label="i" value={0} emptyLabel="x" /></div> }
const ctl = createToggleController(); w.ctl = ctl
export function Follow() { const [on, set] = useState(false); return <div className="flex flex-col items-start gap-6 p-10">
  <GlassFollowButton aria-label="Follow Ana" data-t="a" onPressedChange={(x, d) => { w.a = x; w.d = Object.keys(d) }} /><GlassFollowButton data-t="b" defaultPressed controller={ctl} size="lg" /><GlassFollowButton data-t="c" onPressedChange={() => new Promise((_, no) => setTimeout(() => no(new Error('off')), 300))} onPressError={(e: any) => { w.err = e.message }} errorLabel="Nicht gespeichert" size="sm" />
  <GlassFollowButton data-t="d" onPressedChange={(_, d) => d.cancel()} variant="soft" size="sm" /><GlassFollowButton data-t="e" pressed={on} onPressedChange={set} variant="soft" size="md" icon={null} /><GlassFollowButton data-t="f" iconOnly variant="soft" size="lg" tone="red" /><GlassFollowButton data-t="g" disabled defaultPressed iconOnly /><GlassFollowButton data-t="h" pressed={false} label="Join" pressedLabel="Joined" undoLabel="Leave the club" className="w-40" id="hh" /></div> }
