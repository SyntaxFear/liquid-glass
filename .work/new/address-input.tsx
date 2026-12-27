import { useState, useTransition } from 'react'

import { GlassAddressInput, type GlassAddress, type GlassAddressInputProps, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassForm } from '@/components/liquid-glass/glass-form'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
const KNOWN: Partial<GlassAddress>[] = [
  { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'California', postalCode: '94104' },
  { country: 'US', line1: '12 Market Street', city: 'Boston', region: 'MA', postalCode: '02116' },
  { country: 'FR', line1: '14 rue du Marché', city: 'Lyon', region: 'Rhône', postalCode: '69001' },
  { country: 'us', line1: '12 Market Street', city: 'Denver', region: 'CO', postalCode: '80202', line2: 'Floor 2' },
]
const find = async (query: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => {
  log('asked')([query, country])
  await wait(w.slow ?? 40)
  if (w.fails) throw new Error('no')
  if (signal.aborted) log('aborted')(query)
  return KNOWN.filter((a) => (!country || a.country!.toUpperCase() === country) && a.line1!.toLowerCase().includes(query.toLowerCase())).map((address, i) => ({ value: `${i}`, label: address.line1!, description: address.city, address }))
}
const said = { onValueChange: log('said') }
const US = [{ value: 'CA', label: 'California' }, { value: 'CO', label: 'Colorado' }, { value: 'MA', label: 'Massachusetts' }]

export const Basic = () => <GlassAddressInput aria-label="Address" {...said} />
export const Many = () => <GlassAddressInput required legend="Ship to" loadOptions={find} defaultValue={{ country: 'US' }} regions={{ US }} name="ship" {...said} />
export const Empty = () => <GlassAddressInput aria-label="Address" value={null} />
export const Long = () => (
  <GlassAddressInput
    legend="The address to which the very long delivery is to be delivered"
    className="w-52"
    required
    defaultValue={{ country: 'GS', line1: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogoch Road 118', city: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogoch' }}
  />
)
/** Tried with every country's shape by `window.set`. */
export const Shape = () => {
  const [value, set] = useState<Partial<GlassAddress> | null>({ country: 'US', region: 'CA', postalCode: '94104' })
  const [more, give] = useState<GlassAddressInputProps>({})
  w.set = set
  w.give = give
  return (
    <GlassAddressInput
      aria-label="Address"
      value={value}
      {...more}
      onValueChange={(next) => {
        log('said')(next)
        set(next)
      }}
    />
  )
}
/** Two whose rest comes later, one that fails, one that throws at once. */
export const Fetched = () => (
  <GlassAddressInput
    aria-label="Address"
    defaultValue={{ country: 'US' }}
    loadOptions={async (query) =>
      ['one', 'two', 'bad', 'worse', 'plain'].map((value) => ({
        value,
        label: `${query} ${value}`,
        ...(value !== 'plain' && {
          address: (signal: AbortSignal) => {
            if (value === 'worse') throw new Error('no')
            signal.addEventListener('abort', () => log('aborted')(value))
            return wait(w.slow ?? 60).then(() => {
              if (value === 'bad') throw new Error('no')
              return { line1: `${value} street`, city: `${value} town`, region: 'NY', postalCode: '10001' }
            })
          },
        }),
      }))
    }
    {...said}
  />
)
export const Refusing = () => <GlassAddressInput aria-label="Address" value={{ country: 'US', city: 'Boston', region: 'MA' }} loadOptions={find} {...said} />
export const Late = () => {
  const [value, set] = useState<GlassAddress | null>(null)
  const [, start] = useTransition()
  return <GlassAddressInput aria-label="Address" loadOptions={find} value={value} onValueChange={(next) => void setTimeout(() => start(() => set({ ...next })), 120)} />
}
export const InForm = () => {
  const [off, setOff] = useState(false)
  w.off = setOff
  return (
    <form
      onChange={() => log('heard')(1)}
      onSubmit={(e) => {
        e.preventDefault()
        log('sent')([...new FormData(e.currentTarget)])
      }}
    >
      <fieldset disabled={off}>
        <GlassAddressInput legend="Ship to" name="ship" autoComplete="shipping" required loadOptions={find} defaultValue={{ country: 'US', city: 'Austin' }} {...said} />
      </fieldset>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
export const Listed = () => (
  <form
    onSubmit={(e) => {
      e.preventDefault()
      log('sent')([...new FormData(e.currentTarget)])
    }}
  >
    <GlassAddressInput aria-label="Address" name="ship" required loadOptions={find} defaultValue={{ country: 'US' }} regions={{ US }} />
    <button>Save</button>
  </form>
)
export const One = () => (
  <form
    onSubmit={(e) => {
      e.preventDefault()
      log('sent')([...new FormData(e.currentTarget)])
    }}
  >
    <GlassAddressInput aria-label="Address" name="a" countries={['fr']} labels={{ street: 'Rue', city: 'Ville', postalCode: 'Code postal' }} {...said} />
    <button>Save</button>
  </form>
)
export const Kit = () => (
  <GlassForm
    onSubmit={async (sent) => {
      log('sent')(sent)
      return { 'ship.city': 'No letter gets there.', 'ship.country': 'We do not ship there.' }
    }}
  >
    <GlassAddressInput legend="Ship to" name="ship" loadOptions={find} defaultValue={{ country: 'FR' }} />
    <button>Save</button>
  </GlassForm>
)
export const ReadOnly = () => <GlassAddressInput aria-label="Address" readOnly loadOptions={find} defaultValue={{ country: 'US', line1: '12 Market Street', city: 'Boston' }} {...said} />
