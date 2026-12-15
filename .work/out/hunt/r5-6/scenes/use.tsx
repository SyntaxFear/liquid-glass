import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
const say = (k: string) => (v?: any) => ((window as any).log ??= []).push(k + (v === undefined || v?.nativeEvent ? '' : ':' + JSON.stringify(v)))
const wait = (ms: number, bad?: boolean) => new Promise((ok, no) => setTimeout(() => (bad ? no(new Error('x')) : ok(1)), ms))
const O = ['Day', 'Week', 'Month', 'Year'].map((v) => ({ value: v, label: v }))
export default function Use() {
  const [tab, setTab] = useState('Day'), [v, setV] = useState(40), [s, setS] = useState(false), [c, setC] = useState(false), [n, setN] = useState(0), [vt, setVt] = useState('Day')
  return <main className="flex min-h-dvh flex-col items-start gap-5 bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <div data-k="tabs"><GlassTabs aria-label="t" value={tab} onValueChange={(x) => { say('tab')(x); setTab(x) }} options={O} /></div>
    <div data-k="vtabs"><GlassTabs aria-label="vt" orientation="vertical" value={vt} onValueChange={(x) => { say('vtab')(x); setVt(x) }} options={O.slice(0, 3)} /></div>
    <div data-k="slider" className="w-80"><RangeSlider value={v} onChange={(x) => { say('slider')(x); setV(x) }} label="Volume" name="vol" /></div>
    <div data-k="slideru" className="w-80"><RangeSlider value={v} onChange={say('stuck')} label="Kept by parent" step={10} /></div>
    <div data-k="switch"><Switch checked={s} onChange={(x) => { say('switch')(x); setS(x) }} label="Wifi" /></div>
    <div data-k="check"><Checkbox checked={c} onChange={(x) => { say('check')(x); setC(x) }} label="Agree" /></div>
    <div data-k="btn"><GlassButton onClick={() => { say('btn')(); setN(n + 1) }}>{n % 2 ? 'Saved' : 'Save changes'}</GlassButton></div>
    <div data-k="act"><GlassActionButton onAction={() => { say('act')(); return wait(600) }} pendingLabel="Sending" successLabel="Sent" resetAfter={1500}>Send</GlassActionButton></div>
    <div data-k="actbad"><GlassActionButton onAction={() => { say('actbad')(); return wait(300, true) }} onActionError={() => say('acterr')()} pendingLabel="Sending" errorLabel="Failed" resetAfter={1500}>Send bad</GlassActionButton></div>
    <div data-k="slide" className="w-80"><GlassSlideToConfirm onConfirm={() => { say('slide')(); return wait(300) }} successLabel="Done" resetAfter={1200}>Slide to pay</GlassSlideToConfirm></div>
    <div data-k="group"><GlassButtonGroup aria-label="g">{['A', 'B', 'C'].map((x) => <GlassButtonGroupItem key={x} onClick={() => say('grp')(x)}>{x}{x}</GlassButtonGroupItem>)}</GlassButtonGroup></div>
    <div data-k="tiles" className="w-80"><GlassAccordion variant="tiles">{['One', 'Two', 'Three'].map((x) => <GlassAccordionItem key={x} value={x}><GlassAccordionTrigger>{x}</GlassAccordionTrigger><GlassAccordionContent>Words of {x} that are a little longer than one line is wide here.</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion></div>
    <div data-k="bar" className="w-80"><GlassTabBar aria-label="b" items={['Home', 'Find', 'Me'].map((x) => ({ value: x, label: x, icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg> })) as any} defaultValue={'Home' as any} onValueChange={say('bar') as any} /></div>
  </main>
}
