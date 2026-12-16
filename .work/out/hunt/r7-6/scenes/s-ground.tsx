import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'
const All = () => (<div className="flex flex-col gap-3"><Progress label="Booked" value={70} /><RangeSlider label="Volume" value={40} onChange={() => {}} /><div className="flex items-center gap-5"><Checkbox label="On" checked onChange={() => {}} /><Checkbox label="Off" checked={false} onChange={() => {}} /><GlassKnob aria-label="Bass" size="sm" defaultValue={40} /><GlassProgressCircle label="" aria-label="x" value={60} /></div><RadioGroup label="Berth" value="lo" onChange={() => {}} options={[{ value: 'lo', label: 'Lower' }, { value: 'up', label: 'Upper' }]} /></div>)
export default function S() { return <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 p-6 text-neutral-900 dark:text-white"><GlassCard className="p-5"><All /></GlassCard><GlassCard className="p-5"><div data-theme="light" className="rounded-2xl bg-white p-4 text-neutral-900"><All /></div></GlassCard><GlassCard tintColor="#1e6ef4" className="p-5"><All /></GlassCard><GlassCard surface="liquid" className="p-5"><All /></GlassCard></div> }
