// @ts-nocheck
// A parent that keeps the value and says no: a question first, a limit, a save that fails.
import * as React from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
export function Own() {
  const [on, setOn] = React.useState(true), [ask, setAsk] = React.useState(false), [pin, setPin] = React.useState(true)
  const [days, setDays] = React.useState(['Mon', 'Tue']), [cards, setCards] = React.useState(['Mon', 'Tue']), [price, setPrice] = React.useState(30), [gain, setGain] = React.useState(30), [plan, setPlan] = React.useState('free')
  const two = (l, set) => (d, v) => set(v ? (l.length < 2 ? [...l, d] : l) : l.filter((x) => x !== d))
  window.state = { on, pin, days, cards, price, gain, plan }
  const wait = () => new Promise((r, no) => setTimeout(no, 300))
  return <div style={{ width: 420, padding: 28, display: 'grid', gap: 26 }} className="text-neutral-900 dark:text-white">
    <div data-c="switch"><Switch label="Two-step sign-in" checked={on} onChange={(v) => (v ? setOn(true) : setAsk(true))} /></div>
    <GlassDialog open={ask} onOpenChange={setAsk} alert><GlassDialogContent><GlassDialogTitle>Turn it off?</GlassDialogTitle><GlassDialogDescription>Your account will be less safe.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it on</GlassDialogClose><GlassDialogClose onClick={() => setOn(false)}>Turn off</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <div data-c="toggle"><GlassToggle pressed={pin} onPressedChange={(v) => (v ? setPin(true) : setAsk(true))}>Two-step (Toggle)</GlassToggle></div>
    <div data-c="boxes" style={{ display: 'flex', gap: 20 }}>{['Mon', 'Tue', 'Wed'].map((d) => <Checkbox key={d} label={d} checked={days.includes(d)} onChange={(v) => two(days, setDays)(d, v)} />)}</div>
    <div data-c="cards"><GlassChoiceCardGroup multiple aria-label="Days" value={cards} onValueChange={(v) => v.length <= 2 && setCards(v)}>{['Mon', 'Tue', 'Wed'].map((d) => <GlassChoiceCard key={d} value={d} title={d} />)}</GlassChoiceCardGroup></div>
    <div data-c="slider"><RangeSlider label="At most 60" value={price} onChange={(v) => setPrice(Math.min(v, 60))} /></div>
    <div data-c="knob"><GlassKnob aria-label="At most 60" value={gain} onValueChange={(v) => setGain(Math.min(v, 60))} /></div>
    <div data-c="radio"><RadioGroup label="Plan (saving fails)" value={plan} onChange={async (v) => { try { await wait(); setPlan(v) } catch {} }} options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} /></div>
  </div>
}
// the same four with a parent that takes it at once, 80 ms late, and with no handler
export function Late() {
  const how = new URLSearchParams(location.search).get('at'), T = (s) => (v) => { window.n = (window.n ?? 0) + 1; how === 'late' ? setTimeout(() => s(v), 80) : s(v) }
  const [a, A] = React.useState(false), [b, B] = React.useState(false), [c, C] = React.useState(30), [d, D] = React.useState('free')
  window.state = { a, b, c, d }
  const h = how !== 'none'
  return <form style={{ width: 420, padding: 28, display: 'grid', gap: 26 }}><Switch label="S" name="s" checked={a} {...(h && { onChange: T(A) })} /><Checkbox label="C" name="c" checked={b} {...(h && { onChange: T(B) })} /><RangeSlider label="R" name="r" value={c} {...(h && { onChange: T(C) })} /><RadioGroup label="P" name="p" value={d} {...(h && { onChange: T(D) })} options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} /></form>
}
