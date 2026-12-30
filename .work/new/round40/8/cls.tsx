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
export const CLS = ['', 'max-w-md', 'max-w-md mx-auto', 'w-full', 'w-full max-w-sm', 'w-64', 'w-1/2', 'mt-4', 'mb-8', 'p-6', 'rounded-xl', 'text-lg', 'opacity-50', 'hidden', 'self-end', 'absolute top-4 right-4', 'flex-1', 'shadow-none']
const half = () => Number(new URLSearchParams(location.search).get('d')!.split('/')[2])
export const Box = () => { const n = half(); return <div className="p-4">{Object.entries(all).map(([k, C]: any) => CLS.filter((_, i) => i % 3 === n).map((c) => <div key={k + c} data-k={k} data-c={c} className={`relative mb-2 w-[288px] ${/self|flex-1/.test(c) ? 'flex ' + (/self/.test(c) ? 'flex-col' : '') : ''} ${/abs/.test(c) ? 'h-40' : ''}`}><Held><C className={c} /></Held></div>))}</div> }
const two = ['hidden sm:flex', 'hidden sm:inline-flex', 'max-sm:hidden', 'absolute top-4 right-4', 'fixed bottom-4 inset-x-4', 'sticky top-4']
export const Phone = () => <div>{Object.entries(all).filter(([k]) => !/check|radio|switch|slider|progress/.test(k)).map(([k, C]: any) => two.map((c) => <div key={k + c} data-k={k} data-c={c} className="relative mb-2 h-24 w-[288px]"><Held><C className={c} /></Held></div>))}</div>
