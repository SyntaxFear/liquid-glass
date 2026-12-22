import { useMemo, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassIconPanel, GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { Glyph, type GlyphName } from '@/components/liquid-glass/glass-parts'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const of = (name: string, glyph: GlyphName, group?: string, keywords?: string[], label?: string): GlassIcon => ({ name, icon: <Glyph name={glyph} />, group, keywords, label })
const ICONS = [
  of('arrow-left', 'arrow-left', 'Arrows', ['back']),
  of('ArrowRightIcon', 'arrow-right', 'Arrows', ['next']),
  of('calendar', 'calendar', 'Time', ['day', 'back']),
  of('clock', 'clock', 'Time', ['hour'], 'Watch'),
  of('undo', 'undo', 'Arrows'),
  of('bin', 'trash', undefined, ['arrow']),
]
const MANY = Array.from({ length: 1200 }, (_, i) => of(`icon-${i + 1}`, (['check', 'plus', 'clock', 'file', 'copy'] as const)[i % 5], `Kind ${1 + Math.floor(i / 100)}`))

export const Basic = () => <GlassIconPicker aria-label="Icon" icons={ICONS} defaultValue="calendar" onValueChange={log('said')} />
export const None = () => <GlassIconPicker icons={ICONS} onValueChange={log('said')} suggested={['clock', 'nothing', 'clock', 'arrow-left']} />
export const Many = () => <GlassIconPicker aria-label="Icon" icons={MANY} defaultValue="icon-777" onValueChange={log('said')} />
export const Empty = () => <GlassIconPanel icons={[]} />
export const Long = () => <GlassIconPanel icons={[of('long', 'info', 'A heading that is a good deal longer than the pane is wide, as it happens', [], 'A name that is a good deal longer than the foot of the pane has room for, on one line or on two'), of('b', 'info')]} defaultValue="long" />
export const Panel = () => <GlassIconPanel icons={ICONS.slice(0, 2)} defaultValue="arrow-left" onValueChange={log('said')} />
export const Off = () => <GlassIconPanel disabled icons={ICONS} />
export const Odd = () => (
  <div className="flex gap-3">
    <GlassIconPicker aria-label="Unknown" icons={ICONS} defaultValue="gone" name="a" />
    <GlassIconPicker aria-label="Nothing" icons={ICONS} value="" />
    <GlassIconPicker aria-label="Twice" icons={[of('a', 'check'), of('a', 'plus'), of('b', 'info')]} defaultValue="a" defaultOpen />
    <GlassIconPicker aria-label="Off" disabled icons={ICONS} />
    <GlassIconPicker aria-label="Yours" icons={ICONS} size="lg" className="rounded-xl">
      <b>?</b>
    </GlassIconPicker>
  </div>
)
export const Refusing = () => <GlassIconPicker aria-label="Icon" icons={ICONS} value="calendar" onValueChange={log('said')} />
export const Late = () => {
  const [value, set] = useState<string | null>('calendar')
  return <GlassIconPicker aria-label="Icon" icons={ICONS} value={value} onValueChange={(next) => void setTimeout(() => set(next), 80)} />
}
export const AsChild = () => {
  const [value, set] = useState<string | null>(null)
  return (
    <GlassIconPicker asChild icons={ICONS} value={value} onValueChange={set} closeOnSelect={false}>
      <GlassButton>{value ?? 'Choose'}</GlassButton>
    </GlassIconPicker>
  )
}
export const Changing = () => {
  const [count, set] = useState(12)
  w.only = set
  const icons = useMemo(() => MANY.slice(0, count * 100), [count])
  return <GlassIconPicker aria-label="Icon" icons={icons} />
}
export const InForm = () => {
  const [off, setOff] = useState(false)
  w.off = setOff
  return (
    <form
      onChange={() => log('changes')(1)}
      onSubmit={(e) => {
        e.preventDefault()
        log('sent')([...new FormData(e.currentTarget)])
      }}
    >
      <fieldset disabled={off}>
        <GlassField name="icon">
          <GlassFieldLabel>Picture</GlassFieldLabel>
          <GlassIconPicker required icons={ICONS} />
          <GlassFieldError match="valueMissing">Choose one.</GlassFieldError>
        </GlassField>
        <GlassIconPanel name="other" icons={ICONS} defaultValue="undo" />
      </fieldset>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
