import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupButton } from '@/components/liquid-glass/glass-input-group'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
const o = [{ value: 'a', label: 'Day' }, { value: 'b', label: 'Week' }, { value: 'c', label: 'Month' }]
const P: Record<string, (c: string) => any> = {
  tabs: (c) => <GlassTabs className={c} aria-label="t" options={o} defaultValue="a" />,
  input: (c) => <GlassInput className={c} aria-label="i" defaultValue="Ana" clearable />,
  area: (c) => <GlassTextarea className={c} aria-label="i" defaultValue="Ana" />,
  group: (c) => <GlassInputGroup className={c}><GlassInputGroupInput aria-label="g" defaultValue="Ana" /><GlassInputGroupButton>Go</GlassInputGroupButton></GlassInputGroup>,
  buttons: (c) => <GlassButtonGroup className={c} aria-label="b"><GlassButtonGroupItem>One</GlassButtonGroupItem><GlassButtonGroupItem>Two</GlassButtonGroupItem></GlassButtonGroup>,
  toggles: (c) => <GlassToggleGroup className={c} aria-label="b" defaultValue={['x']}><GlassToggleGroupItem value="x">One</GlassToggleGroupItem><GlassToggleGroupItem value="y">Two</GlassToggleGroupItem></GlassToggleGroup>,
  otp: (c) => <GlassOtpInput className={c} aria-label="o" />,
  password: (c) => <GlassPasswordInput className={c} aria-label="p" />,
  wheel: (c) => <GlassWheelPicker className={c} aria-label="w" intro={false}><GlassWheel aria-label="h" unit="h" options={[1, 2, 3]} /><GlassWheel aria-label="m" unit="min" options={[10, 20, 30]} /></GlassWheelPicker>,
  radial: (c) => <GlassRadialMenu className={c} label="Add" items={[{ label: 'a', icon: 'a', onSelect() {} }]} />,
  native: (c) => <GlassNativeSelect className={c} aria-label="n"><option>One</option></GlassNativeSelect>,
  battery: (c) => <GlassBattery className={c} aria-label="b" value={50} />,
  gauge: (c) => <GlassGauge className={c} aria-label="g" value={50} />,
  circle: (c) => <GlassProgressCircle className={c} aria-label="g" value={50} />,
}
const All = ({ c }: { c: string }) => <main className="grid max-w-3xl grid-cols-1 gap-3 p-4">{Object.entries(P).map(([n, f]) => <div key={n} data-k={n}>{f(c)}</div>)}</main>
export const Plain = () => <All c="" />
export const Auto = () => <All c="mx-auto" />
export const AutoMd = () => <All c="md:mx-auto" />
