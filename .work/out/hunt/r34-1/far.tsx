import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassInput } from '@/components/liquid-glass/glass-input'
export const All = () => (
  <div className="flex flex-col gap-2">
    <form id="far" onSubmit={(e) => { e.preventDefault(); (window as any).sent = [...new FormData(e.currentTarget)].map((x) => x.join('=')) }}><button>Send</button><button type="reset">Reset</button></form>
    <GlassEqualizer aria-label="eq" form="far" name="eq" bands={['a', 'b']} defaultValue={[1, 0]} />
    <GlassXYPad aria-label="xy" form="far" x={{ label: 'X', name: 'x' }} y={{ label: 'Y', name: 'y' }} defaultValue={{ x: 10, y: 10 }} />
    <GlassTimeZonePicker aria-label="zone" form="far" name="zone" defaultValue="local" />
    <GlassWheelPicker {...({ 'aria-label': 'wheel', form: 'far', name: 'wheel', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }], defaultValue: 'a' } as any)} />
    <GlassInput aria-label="inp" form="far" name="inp" defaultValue="z" />
  </div>
)
