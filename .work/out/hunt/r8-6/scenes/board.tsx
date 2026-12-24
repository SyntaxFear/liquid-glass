import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const n = () => {}
const o = [{ value: 'a', label: 'Lower' }, { value: 'b', label: 'Upper' }]
export const Board = ({ few = false }: { few?: boolean }) => (
  <div className="flex w-full flex-col gap-3 text-sm">
    <Progress label="Booked" value={60} />
    <RangeSlider label="Volume" value={40} onChange={n} />
    <div className="flex items-center gap-4"><Checkbox label="On" checked onChange={n} /><Checkbox label="Off" checked={false} onChange={n} /><Switch aria-label="s" checked onChange={n} /><Switch aria-label="t" checked={false} onChange={n} /></div>
    <div className="flex items-center gap-4"><GlassKnob aria-label="Bass" size="sm" defaultValue={40} /><GlassProgressCircle aria-label="x" value={60} /><RadioGroup label="Berth" value="a" onChange={n} options={o} /></div>
    <GlassStepper aria-label="Steps" value="b" steps={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }, { value: 'c', label: 'Three' }]} />
    {!few && <>
      <GlassTabs aria-label="V" defaultValue="a" options={o} />
      <div className="flex items-center gap-3"><GlassToggleGroup aria-label="O" defaultValue="l" size="sm"><GlassToggleGroupItem value="l">Left</GlassToggleGroupItem><GlassToggleGroupItem value="r">Right</GlassToggleGroupItem></GlassToggleGroup><GlassSoftButton>Soft</GlassSoftButton><GlassButton>Ok</GlassButton></div>
      <GlassField invalid name="q"><GlassInput defaultValue="Mina" className="w-full" /><GlassInputError match={true} hideAfter={0}>Ten digits</GlassInputError></GlassField>
      <GlassSelect label="Seat" options={o} defaultValue="a" className="w-full" />
      <div className="flex items-center gap-3"><GlassRating aria-label="r" defaultValue={3} /><GlassChip tone="green">Free</GlassChip><GlassChip>Quiet</GlassChip></div>
      <GlassChoiceCardGroup aria-label="D" defaultValue="s"><GlassChoiceCard value="s" title="Standard" trailing="Free" /><GlassChoiceCard value="e" title="Express" trailing="$12" /></GlassChoiceCardGroup>
    </>}
  </div>
)
