import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassTabs, GlassCard, GlassButton } from '@/components/liquid-glass'
const One = () => <div className="flex flex-col gap-5 p-5"><GlassStepper aria-label="s" defaultValue="b" steps={['a', 'b', 'c'].map((v) => ({ value: v, label: v }))} /><Checkbox checked={false} label="Check" /><Switch checked={false} label="Switch" /><GlassTabs aria-label="t" value="a" onValueChange={() => {}} options={[{ value: 'a', label: 'Day' }, { value: 'b', label: 'Week' }]} /><GlassButton className="self-start">Go</GlassButton><GlassCard className="p-4">Card</GlassCard></div>
export default function Sec() { return <div className="bg-white text-neutral-900"><style>{'.dark{color-scheme:dark}'}</style><One /><div className="dark bg-[#1c1d20] text-white" style={{ '--glass-surface': 'initial' } as any}><One /></div><div data-theme="dark" className="bg-[#1c1d20] text-white" style={{ '--glass-surface': '#1c1d20' } as any}><One /></div></div> }
