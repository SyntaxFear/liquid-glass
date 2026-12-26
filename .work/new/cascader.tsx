import { useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const o = (value: string, children?: GlassCascaderOption[], disabled?: boolean): GlassCascaderOption => ({ value, label: value.toUpperCase(), children, disabled })
/** The same names stand in two lists: only the way tells them apart. */
const TREE = [o('a', [o('x', [o('1'), o('2')]), o('y'), o('z', [o('3')], true)]), o('b', [o('x', [o('1')]), o('w', [])]), o('c'), o('d', undefined, true)]

export const Basic = () => <GlassCascader aria-label="Place" options={TREE} defaultValue={['a', 'x', '2']} onValueChange={log('values')} />
export const Many = () => {
  const [options] = useState(() => Array.from({ length: 60 }, (_, i) => o(`r${i}`, Array.from({ length: 60 }, (_, k) => o(`s${i}.${k}`)))))
  return <GlassCascader aria-label="Place" options={options} defaultValue={['r40', 's40.50']} search="Search" defaultOpen />
}
export const Empty = () => <GlassCascader aria-label="Place" options={[]} defaultOpen />
export const Long = () => (
  <GlassCascader
    aria-label="Donaudampfschifffahrtsgesellschaft"
    className="w-full"
    defaultValue={['1', '2', '3', '4']}
    options={[{ value: '1', label: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch', children: [{ value: '2', label: 'Donaudampfschifffahrtsgesellschaft', children: [{ value: '3', label: 'مرحبا بكم في القائمة الطويلة', children: [{ value: '4', label: 'Kraftfahrzeughaftpflichtversicherung' }] }] }] }]}
  />
)
export const Accents = () => (
  <GlassCascader aria-label="Place" className="w-80" search="Search" defaultValue={['cl', 'v']} options={[{ value: 'cl', label: 'Chile', children: [{ value: 'v', label: 'Valparaíso' }, { value: 'x', label: 'Łódź' }] }]} />
)
export const Any = () => <GlassCascader aria-label="Folder" options={TREE} anyLevel search="Search" onValueChange={log('values')} />
export const Refusing = () => <GlassCascader aria-label="Place" options={TREE} value={['a', 'y']} onValueChange={log('values')} />
export const Late = () => {
  const [value, set] = useState<string[] | null>(null)
  return <GlassCascader aria-label="Place" options={TREE} value={value} onValueChange={(v) => setTimeout(set, 80, v)} />
}
export const Data = () => {
  const [options, set] = useState(TREE)
  const [value, setValue] = useState<string[] | null>(['a', 'x', '2'])
  const [off, setOff] = useState(false)
  Object.assign(w, { options: set, value: setValue, off: setOff })
  return <GlassCascader aria-label="Place" options={options} value={value} onValueChange={(v, on) => (log('labels')(on.map((x) => x.label).join('>')), setValue(v))} disabled={off} />
}
/** Each answer is the test's. */
export const Load = () => {
  w.asked ??= []
  w.aborted ??= []
  w.answer ??= {}
  return (
    <GlassCascader
      aria-label="Folder"
      options={[o('p', []), o('q', []), o('r')]}
      loadChildren={({ value }, { signal }) =>
        new Promise((done, fail) => {
          w.asked.push(value)
          signal.addEventListener('abort', () => w.aborted.push(value))
          w.answer[value] = (list?: string[], bad?: boolean) => (bad ? fail(new Error('offline')) : done(list?.map((one) => o(one, one.endsWith('+') ? [] : undefined))))
        })
      }
      onValueChange={log('values')}
    />
  )
}
export const InForm = () => (
  <form onChange={() => (w.heard = (w.heard ?? 0) + 1)} onSubmit={(e) => (e.preventDefault(), (w.sent = [...new FormData(e.currentTarget).entries()].map((x) => x.join('='))))}>
    <GlassField name="place">
      <GlassFieldLabel>Where from</GlassFieldLabel>
      <GlassCascader options={TREE} required search="Search" />
    </GlassField>
    <GlassButton type="submit">Send</GlassButton>
    <GlassButton type="reset">Reset</GlassButton>
  </form>
)
export const Off = () => (
  <>
    <GlassCascader aria-label="Off" options={TREE} defaultValue={['c']} disabled />
    <GlassCascader aria-label="Read" options={TREE} defaultValue={['c']} readOnly />
  </>
)
export const Own = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [open, set] = useState(false)
  Object.assign(w, { ref, open: set })
  return <GlassCascader ref={ref} id="mine" data-mine="1" aria-label="Place" options={TREE} open={open} onOpenChange={(v) => (log('opens')(v), set(v))} onKeyDown={() => (w.key = true)} className="w-56" size="sm" clearable={false} defaultValue={['c']} />
}
export const OnCard = () => (
  <GlassCard className="w-96 rounded-[28px] p-5">
    <GlassCascader aria-label="Place" options={TREE} className="w-full" />
  </GlassCard>
)
