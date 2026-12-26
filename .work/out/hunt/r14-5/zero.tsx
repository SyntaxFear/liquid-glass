// @ts-nocheck
import * as React from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
const S = ({ k, ...p }) => { const [v, set] = React.useState(p.at ?? p.min); return <div data-k={k}><RangeSlider label={k} name={k} {...p} value={v} onChange={(n) => { ((window.S ??= {})[k] ??= []).push(Object.is(n, -0) ? '-0' : String(n)); set(n) }} /></div> }
export const Zero = () => <form className="flex w-80 flex-col gap-3 p-6">
  <S k="a" min={-1} max={1} step={0.1} /><S k="b" min={-10} max={10} /><S k="c" min={-0.5} max={0.5} step={0.05} /><S k="d" min={0.05} max={3} step={0.01} /><S k="e" min={-100} max={100} step={25} /><S k="f" min={1} max={2} step={0.07} />
  <div data-k="knob"><GlassKnob label="Pan" name="knob" min={-50} max={50} defaultValue={-50} /></div><div data-k="knob2"><GlassKnob label="Fine" name="knob2" min={-1} max={1} step={0.1} defaultValue={-1} /></div>
  <div data-k="num"><GlassNumberInput aria-label="N" name="num" min={-1} max={1} step={0.1} defaultValue={-0.3} /></div>
  <div data-k="stat" className="flex gap-6"><GlassStat label="Balance" value={-0.3} format={{ maximumFractionDigits: 0 }} /><GlassStat label="Profit" value={-0.004} format={{ style: 'currency', currency: 'EUR' }} change={-0.0004} /><GlassNumberTicker value={-0.2} format={{ maximumFractionDigits: 0 }} /></div>
</form>
export const Today = () => <form className="p-6"><GlassDatePicker aria-label="D" name="d" /><output>{new Date().toString()}</output></form>
