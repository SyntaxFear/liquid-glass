import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { Component } from 'react'
const o = [{ value: 'a', label: 'Oslo' }, { value: 'b', label: 'Rome' }]
const all: any = {
  alert: (p: any) => <GlassAlert title="Saved" {...p}>All is there.</GlassAlert>, avatar: (p: any) => <GlassAvatar name="Ana Beridze" {...p} />, badge: (p: any) => <GlassBadge {...p}>New</GlassBadge>, button: (p: any) => <GlassButton {...p}>Book</GlassButton>,
  group: (p: any) => <GlassButtonGroup aria-label="g" {...p}><GlassButtonGroupItem>Copy</GlassButtonGroupItem><GlassButtonGroupItem>Edit</GlassButtonGroupItem></GlassButtonGroup>, calendar: (p: any) => <GlassCalendar aria-label="Day" {...p} />, card: (p: any) => <GlassCard {...p}>Words</GlassCard>,
  check: (p: any) => <Checkbox label="Terms" {...p} />, chip: (p: any) => <GlassChip {...p}>Parking</GlassChip>, combo: (p: any) => <GlassCombobox aria-label="City" options={o} {...p} />, date: (p: any) => <GlassDatePicker aria-label="Day" {...p} />, field: (p: any) => <GlassField label="Name" {...p}><GlassInput /></GlassField>,
  input: (p: any) => <GlassInput aria-label="Name" {...p} />, item: (p: any) => <GlassItem title="Ana Beridze" description="The jeep leaves at six" {...p} />, progress: (p: any) => <Progress label="Up" value={40} {...p} />, radio: (p: any) => <RadioGroup label="City" options={o} {...p} />, select: (p: any) => <GlassSelect aria-label="City" options={o} {...p} />,
  slider: (p: any) => <RangeSlider label="Loud" {...p} />, stepper: (p: any) => <GlassStepper aria-label="Way" steps={o} {...p} />, switch: (p: any) => <Switch label="Wifi" {...p} />, table: (p: any) => <GlassTable aria-label="T" {...p}><GlassTableBody><GlassTableRow><GlassTableCell>Ana</GlassTableCell><GlassTableCell>Rome</GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>,
  tabs: (p: any) => <GlassTabs aria-label="T" options={o} {...p} />, area: (p: any) => <GlassTextarea aria-label="Say" {...p} />, toggle: (p: any) => <GlassToggleGroup aria-label="A" {...p}><GlassToggleGroupItem value="l">Left</GlassToggleGroupItem><GlassToggleGroupItem value="r">Right</GlassToggleGroupItem></GlassToggleGroup> }
class Held extends Component<any, any> { state = { bad: '' }; static getDerivedStateFromError(e: any) { return { bad: String(e.message) } } render() { return this.state.bad ? <p data-bad="">{this.state.bad}</p> : this.props.children } }
all.div = (p: any) => <div {...p}>Words</div>
const C = ['', 'mx-4', 'mx-4 md:mx-0', 'mx-auto', 'ms-4', 'absolute inset-x-0 mx-auto', 'absolute inset-x-4 bottom-4', 'absolute inset-0', 'absolute left-1/2 -translate-x-1/2', 'md:absolute md:right-0', 'absolute inset-x-4 md:static', 'md:w-1/2', 'md:hidden', 'hidden md:block', 'max-md:hidden', 'w-full mx-4', 'max-w-40', 'w-fit', 'self-center', 'flex-1 mx-2']
const P: any = { block: 'relative w-[288px]', row: 'relative flex w-[288px] gap-2', col: 'relative flex w-[288px] flex-col', grid: 'relative grid w-[288px]', list: 'relative w-[288px] space-y-4 [&>*]:rounded-none' }
export const Box = () => <div className="p-4">{Object.entries(all).map(([k, X]: any) => Object.keys(P).map((w) => C.map((c) => <div key={k + w + c} data-k={k} data-w={w} data-c={c} className={`${P[w]} mb-2 ${/absolute/.test(c) ? 'h-40' : ''}`}><Held><X className={c} /></Held></div>)))}</div>
