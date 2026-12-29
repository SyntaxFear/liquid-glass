import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const w = (typeof window === 'undefined' ? {} : window) as any
const sizes = ['Extra small', 'Small', 'Medium', 'Large', 'Extra large and very comfortable']
const places = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }] }] }, { value: 'as', label: 'Asia', children: [{ value: 'jp', label: 'Japan' }] }]
// A form as an app has it: ours between the kit's older ones, sent empty.
export const Form = () => (
  <form className="grid max-w-3xl grid-cols-2 gap-5" onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)] }}>
    <GlassField name="a"><GlassFieldLabel>Select</GlassFieldLabel><GlassSelect required placeholder="Choose" options={[{ value: 'x', label: 'X' }]} /><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
    <GlassField name="b"><GlassFieldLabel>Place</GlassFieldLabel><GlassCascader required options={places} className="w-full" /><GlassFieldError match="valueMissing">Choose a place.</GlassFieldError></GlassField>
    <GlassField name="c"><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker required className="w-full" /><GlassFieldError match="valueMissing">Choose a day.</GlassFieldError></GlassField>
    <GlassField name="d"><GlassFieldLabel>Month</GlassFieldLabel><GlassMonthPicker required className="w-full" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
    <GlassField name="e"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required /><GlassFieldError match="valueMissing">Say your name.</GlassFieldError></GlassField>
    <GlassField name="f"><GlassFieldLabel>Query</GlassFieldLabel><GlassCodeEditor required rows={3} lang="sql" /><GlassFieldError match="valueMissing">Write one.</GlassFieldError></GlassField>
    <GlassField name="g"><GlassFieldLabel>Fit</GlassFieldLabel><GlassWheelPicker required defaultValue={null} options={sizes} intro={false} /><GlassFieldError match="valueMissing">Choose a fit.</GlassFieldError></GlassField>
    <GlassField name="h"><GlassFieldLabel>Birthday</GlassFieldLabel><GlassDateReel defaultValue="2000-05-05" /></GlassField>
    <GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton>
  </form>
)
// Seen beside the kit's own.
export const Beside = () => (
  <div className="grid max-w-4xl grid-cols-3 gap-5">
    <GlassGauge label="Load" value={64} /><GlassProgressCircle value={64} aria-label="Done" /><GlassEqualizer aria-label="Eq" defaultValue={[3, -4, 6, 0, 8, 2]} className="w-full" />
    <span>slider</span><div className="flex items-center gap-2"><GlassLikeButton count={41} defaultPressed /><GlassToggle aria-label="Bold" defaultPressed>B</GlassToggle><GlassButton>Button</GlassButton></div><GlassCard className="p-5"><h3>Card</h3><p>Words</p></GlassCard>
    <GlassCodeBlock lang="ts" code={'const a = [1, 2]\n// note'} /><GlassCodeEditor aria-label="c" lang="ts" rows={2} defaultValue={'const a = [1, 2]\n// note'} /><GlassCardStack><div>One</div><div>Two</div><div>Three</div></GlassCardStack>
    <GlassFunnelChart data={[{ label: 'Seen', value: 100 }, { label: 'Paid', value: 30 }]} /><GlassProductCard title="Mug" href="#" price={24} onAdd={() => {}} /><GlassLyrics value={2} className="h-40" lines={[{ time: 0, text: 'One line' }, { time: 4, text: 'Another line' }, { time: 8, text: '' }, { time: 12, text: 'A third' }, { time: 14, text: 'And more' }]} />
  </div>
)
const free = ['2026-10-16T09:00', '2026-10-16T09:30', '2026-10-16T14:00', '2026-10-17T10:00', '2026-10-17T18:00', '2026-11-03T10:00']
export const Phone = () => {
  const [v, setV] = useState<string | null>('Medium')
  w.size = v
  return (
    <div className="flex flex-col gap-6"><div className="h-20">top</div>
      <GlassWheelPicker aria-label="Size" options={sizes} value={v} onValueChange={setV} className="w-full" />
      <GlassCardStack aria-label="Deck" onValueChange={(i) => (w.card = i)}>{['One', 'Two', 'Three'].map((x) => <div key={x} className="h-40">{x}</div>)}</GlassCardStack>
      <GlassBookingSlots aria-label="Visit" slots={free} today="2026-10-10" className="w-full" onValueChange={(x) => (w.slot = x)} />
      <GlassCascader aria-label="Place" options={places} search="Find" onValueChange={(x) => (w.way = x)} />
      <GlassMonthPicker aria-label="Month" today="2026-10-10" onValueChange={(x) => (w.month = x)} />
      <GlassFunnelChart aria-label="Funnel" onActiveChange={(x) => (w.act = x)} data={[{ label: 'Seen', value: 100 }, { label: 'Paid', value: 30 }]} />
      <GlassEqualizer aria-label="Eq" className="w-full" onValueCommit={(x) => (w.eq = x)} />
      <GlassVirtualList className="h-72" items={Array.from({ length: 1000 }, (_, i) => i)}>{(i) => <GlassItem title={`Row ${i}`} />}</GlassVirtualList><div className="h-96">end</div>
    </div>
  )
}
