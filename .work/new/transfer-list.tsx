import { useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const of = (n: number) => Array.from({ length: n }, (_, i) => ({ value: `v${i}`, label: `Thing ${i}` }))

export const Basic = () => <GlassTransferList aria-label="Things" options={of(6)} defaultValue={['v1', 'v4']} onValueChange={log('values')} />
export const Many = () => <GlassTransferList aria-label="Things" options={of(1000)} defaultValue={of(1000).filter((_, i) => i % 2).map((o) => o.value)} filterable onValueChange={log('values')} />
export const Empty = () => <GlassTransferList aria-label="Things" options={[]} filterable />
export const Long = () => (
  <GlassTransferList
    aria-label="Things"
    fromLabel="Donaudampfschifffahrtsgesellschaft"
    toLabel="قائمة الأشياء المختارة لهذا اليوم الطويل"
    options={[
      { value: 'a', label: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch', description: 'A line that goes on and on and on and on' },
      { value: 'b', label: 'مرحبا بكم في القائمة', trailing: '12:30' },
      { value: 'c', label: 'Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen', group: 'A group with a name that is long' },
    ]}
    defaultValue={['c']}
  />
)
/** Some that stay, groups, options and value that are the test's; one in the value that is no option. */
export const Data = () => {
  const [options, set] = useState<any[]>([{ value: 'a', label: 'Ana', group: 'One' }, { value: 'b', label: 'Ben', group: 'One', disabled: true }, { value: 'c', label: 'Cleo', group: 'Two' }, { value: 'd', label: 'Dan and Ana', group: 'Two' }, { value: 'e', label: 'Eve', group: 'Two', disabled: true }])
  const [value, setValue] = useState(['e', 'gone'])
  w.options = set
  w.value = setValue
  return <GlassTransferList aria-label="People" options={options} value={value} onValueChange={(v) => (log('values')(v), setValue(v))} filterable toLabel="Team" />
}
export const Refusing = () => <GlassTransferList aria-label="Things" options={of(6)} value={['v1']} onValueChange={log('values')} />
export const Late = () => {
  const [value, set] = useState<string[]>([])
  return <GlassTransferList aria-label="Things" options={of(6)} value={value} onValueChange={(v) => setTimeout(set, 80, v)} />
}
/** Written new at every render. */
export const Fresh = () => {
  const [value, set] = useState('v1')
  const [, again] = useState(0)
  w.again = again
  return <GlassTransferList aria-label="Things" options={of(6)} value={value.split(' ').filter(Boolean)} onValueChange={(v) => set(v.join(' '))} />
}
export const InForm = () => {
  const [off, set] = useState(false)
  w.off = set
  return (
    <form onChange={() => (w.heard = (w.heard ?? 0) + 1)} onSubmit={(e) => (e.preventDefault(), (w.sent = [...new FormData(e.currentTarget).entries()].map((x) => x.join('='))))}>
      <GlassField name="things" disabled={off}>
        <GlassFieldLabel>What to bring</GlassFieldLabel>
        <GlassTransferList options={of(4)} required filterable />
      </GlassField>
      <GlassButton type="submit">Send</GlassButton>
      <GlassButton type="reset">Reset</GlassButton>
    </form>
  )
}
export const Off = () => (
  <>
    <GlassTransferList aria-label="Off" options={of(4)} defaultValue={['v1']} disabled onValueChange={log('values')} />
    <GlassTransferList aria-label="Read" options={of(4)} defaultValue={['v1']} readOnly onValueChange={log('values')} />
  </>
)
export const Own = () => {
  const ref = useRef<HTMLDivElement>(null)
  w.ref = ref
  return <GlassTransferList ref={ref} id="mine" data-mine="1" aria-label="Things" options={of(30)} className="h-96 w-[30rem] max-w-full" size="lg" countLabel={(a, b) => `${a}/${b}`} />
}
