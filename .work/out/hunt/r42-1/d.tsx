'use client'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToggleGroup } from '@/components/liquid-glass/glass-toggle-group'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
const P: Record<string, (c: string) => any> = {
  tabs: (c) => <GlassTabs aria-label="t" defaultValue="a" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} className={c} />,
  toggles: (c) => <GlassToggleGroup aria-label="g" defaultValue={['a']} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }] as any} className={c} />,
  group: (c) => <GlassButtonGroup aria-label="b" className={c}><GlassButtonGroupItem>One</GlassButtonGroupItem><GlassButtonGroupItem>Two</GlassButtonGroupItem></GlassButtonGroup>,
  faces: (c) => <GlassAvatarGroup className={c}><GlassAvatar name="A B" /><GlassAvatar name="C D" /></GlassAvatarGroup>, battery: (c) => <GlassBattery value={50} className={c} />, gauge: (c) => <GlassGauge value={50} label="G" className={c} />, knob: (c) => <GlassKnob label="K" defaultValue={5} className={c} />, ring: (c) => <GlassProgressCircle value={40} label="Goal" className={c} />, ticker: (c) => <GlassNumberTicker value={40} className={c} />, spin: (c) => <GlassSpinner className={c} />, theme: (c) => <GlassThemeSwitcher className={c} />, input: (c) => <GlassInput aria-label="i" className={c} />, mask: (c) => <GlassMaskedInput aria-label="m" mask="##" end="kg" className={c} />, length: (c) => <GlassDurationPicker aria-label="d" className={c} />, zone: (c) => <GlassTimeZonePicker aria-label="z" className={c} />,
}
export function All() { return <div className="flex flex-col gap-3">{Object.entries(P).map(([n, make]) => <div key={n} className="grid grid-cols-3 gap-2">{['', 'mx-auto', 'mt-1 md:mx-auto'].map((c) => <div key={c} data-cell={`${n}|${c}`}>{make(c)}</div>)}</div>)}</div> }
