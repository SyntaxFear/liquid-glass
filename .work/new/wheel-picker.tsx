import { useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const sizes = ['Extra small', 'Small', 'Medium', 'Large', 'Extra large']
const numbers = (n: number, step = 1) => Array.from({ length: n }, (_, i) => i * step)

export const Basic = () => <GlassWheelPicker aria-label="Size" options={sizes} defaultValue="Medium" onValueChange={log('said')} />
export const Two = () => (
  <GlassWheelPicker aria-label="Cook for" intro={false}>
    <GlassWheel aria-label="Hours" unit="hours" options={numbers(24)} defaultValue={2} onValueChange={log('hours')} />
    <GlassWheel aria-label="Minutes" unit="min" loop options={numbers(12, 5)} defaultValue={30} onValueChange={log('minutes')} />
  </GlassWheelPicker>
)
export const Many = () => <GlassWheelPicker aria-label="Number" options={numbers(10000)} defaultValue={5000} intro={false} onValueChange={log('said')} />
export const Empty = () => <GlassWheelPicker aria-label="Nothing" options={[]} name="none" />
export const One = () => <GlassWheelPicker aria-label="One" options={['Only']} loop intro={false} onValueChange={log('said')} />
export const Long = () => <GlassWheelPicker aria-label="Long" options={['Donaudampfschifffahrtsgesellschaftskapitänsmütze and all that goes with it', 'Short', '🎈 Balloon', 'مرحبا بالعالم', 'שלום']} defaultValue="Short" unit="pieces" />
export const Off = () => {
  const [on, set] = useState(false)
  w.off = set
  return (
    <>
      <GlassWheelPicker aria-label="Some" intro={false} options={['a', 'b', 'c', 'd', 'e'].map((value) => ({ value, label: `Entry ${value}`, disabled: 'acd'.includes(value) }))} onValueChange={log('said')} />
      <GlassWheelPicker aria-label="All" intro={false} options={[{ value: 1, disabled: true }, { value: 2, disabled: true }]} onValueChange={log('all')} />
      <GlassWheelPicker aria-label="Turned off" intro={false} disabled={on} options={sizes} onValueChange={log('turned')} />
      <GlassWheelPicker aria-label="Read" intro={false} readOnly options={sizes} defaultValue="Small" onValueChange={log('read')} />
    </>
  )
}
export const Twice = () => <GlassWheelPicker aria-label="Twice" intro={false} options={['x', 'same', 'y', 'same', 'z']} onValueChange={log('said')} />
export const None = () => (
  <form
    onSubmit={(e) => {
      e.preventDefault()
      log('sent')([...new FormData(e.currentTarget)])
    }}
    onChange={() => log('changes')(1)}
  >
    <GlassField name="size">
      <GlassFieldLabel>Size</GlassFieldLabel>
      <GlassWheelPicker options={sizes} defaultValue={null} required intro={false} onValueChange={log('said')} />
      <GlassFieldError match="valueMissing">Choose a size.</GlassFieldError>
    </GlassField>
    <button>Save</button>
    <button type="reset">Reset</button>
  </form>
)
export const InForm = () => {
  const [shut, setShut] = useState(false)
  w.shut = setShut
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        log('sent')(Object.fromEntries(new FormData(e.currentTarget)))
      }}
      onChange={(e) => log('changes')(Object.fromEntries(new FormData(e.currentTarget)))}
    >
      <fieldset disabled={shut}>
        <GlassWheelPicker aria-label="Cook for" intro={false}>
          <GlassWheel aria-label="Hours" name="hours" unit="hours" options={numbers(24)} defaultValue={2} onValueChange={log('hours')} />
          <GlassWheel aria-label="Minutes" name="minutes" unit="min" loop options={numbers(12, 5)} defaultValue={30} />
        </GlassWheelPicker>
      </fieldset>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
/** A parent that refuses "Large", one that answers after `w.wait` ms, and one that changes the value by itself. */
export const Refusing = () => {
  const [v, set] = useState<string | null>('Medium')
  w.set = set
  return <form><GlassWheelPicker aria-label="Size" name="size" options={sizes} value={v} intro={false} onValueChange={(x) => { log('said')(x); if (x !== 'Large') set(x) }} /></form>
}
export const Late = () => {
  const [v, set] = useState<string | null>('Medium')
  return <GlassWheelPicker aria-label="Size" options={sizes} value={v} intro={false} onValueChange={(x) => { log('said')(x); setTimeout(() => set(x), w.wait ?? 80) }} />
}
export const Changing = () => {
  const [list, set] = useState<string[]>(['a', 'b', 'c', 'd'])
  const [there, setThere] = useState(true)
  w.list = set
  w.there = setThere
  return there ? <form><GlassWheelPicker aria-label="Letters" name="letter" options={list.map((value) => ({ value, label: `Letter ${value}` }))} defaultValue="c" intro={false} onValueChange={log('said')} /></form> : null
}
export const Refs = () => {
  const [n, set] = useState(0)
  const [log1] = useState(() => (el: unknown) => log('refs')(!!el))
  w.draw = () => set((x) => x + 1)
  return <GlassWheelPicker aria-label={`Drawn ${n}`} intro={false} ref={log1}><GlassWheel aria-label="A" options={['a', 'b']} ref={log1} /></GlassWheelPicker>
}
export const Rtl = () => (
  <div dir="rtl">
    <GlassWheelPicker aria-label="Two" intro={false}>
      <GlassWheel aria-label="First" options={numbers(5)} />
      <GlassWheel aria-label="Second" options={numbers(5)} />
    </GlassWheelPicker>
  </div>
)
export const Own = () => <GlassWheelPicker id="mine" data-mine="" style={{ marginTop: 3 }} ref={(el) => void (w.root = el)} onKeyDown={() => log('keys')(1)} aria-label="Own" aria-describedby="hint" options={sizes} className="w-80" />
export const InDialog = () => (
  <GlassDialog defaultOpen onOpenChange={log('opened')}>
    <GlassDialogContent>
      <GlassDialogTitle>Size</GlassDialogTitle>
      <GlassWheelPicker aria-label="Size" options={sizes} defaultValue="Medium" intro={false} onValueChange={log('said')} />
    </GlassDialogContent>
  </GlassDialog>
)
/** Wrong on a panel, light or dark; three wheels with little room; and in a column, which would stretch it. */
export const Wrong = () => (
  <form onSubmit={(e) => e.preventDefault()}>
    <GlassPanel className="w-72 p-5">
      <GlassField name="size"><GlassFieldLabel>Size</GlassFieldLabel><GlassWheelPicker options={sizes} defaultValue={null} required intro={false} className="w-full" /><GlassFieldError match="valueMissing">Choose a size.</GlassFieldError></GlassField>
      <button>Save</button>
    </GlassPanel>
  </form>
)
export const Three = () => (
  <div className="w-66">
    <GlassWheelPicker aria-label="Time" intro={false}>
      {['hours', 'minutes', 'seconds'].map((unit) => <GlassWheel key={unit} aria-label={unit} unit={unit} options={numbers(60)} defaultValue={11} />)}
    </GlassWheelPicker>
  </div>
)
export const Stretched = () => <div className="flex w-96 flex-col"><GlassWheelPicker aria-label="Size" intro={false} options={sizes} /></div>
export const Years = () => <GlassWheelPicker aria-label="Year" intro={false} options={Array.from({ length: 60 }, (_, i) => 1990 + i)} defaultValue={2026} />
export const Seven = () => <div style={{ width: 288 }}><GlassWheelPicker aria-label="Years" intro={false}>{Array.from({ length: 7 }, (_, i) => <GlassWheel key={i} aria-label={`Year ${i}`} options={Array.from({ length: 60 }, (_, i) => 1990 + i)} defaultValue={2026} />)}</GlassWheelPicker></div>
/** Room that shrinks: what is given up, and what never. */
export const Tight = () => (
  <div className="grid gap-3">
    {[160, 220, 264, 288, 320].map((width) => (
      <div key={width} data-at={width} style={{ width }}>
        <GlassWheelPicker aria-label="Time" intro={false}>
          <GlassWheel aria-label="Year" options={[2024, 2025, 2026, 2027]} defaultValue={2025} />
          {['hours', 'minutes'].map((unit) => <GlassWheel key={unit} aria-label={unit} unit={unit} options={numbers(60)} defaultValue={11} />)}
        </GlassWheelPicker>
      </div>
    ))}
  </div>
)
