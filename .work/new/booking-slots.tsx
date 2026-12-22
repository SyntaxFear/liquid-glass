import { StrictMode, useState } from 'react'

import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const T = '2026-10-16'
const at = (day: string, ...times: string[]) => times.map((time) => `2026-${day}T${time}`)
const SOME = [...at('10-21', '14:00', '09:00', '09:30', '10:00', '17:30'), ...at('10-19', '09:00', '13:00'), ...at('11-03', '08:00', '12:00', '16:59', '17:00')]

export const Basic = () => <GlassBookingSlots aria-label="Visit" today={T} slots={SOME} onValueChange={log('said')} />
export const Many = () => <GlassBookingSlots aria-label="Visit" today={T} slots={Array.from({ length: 96 * 20 }, (_, i) => `2026-10-${String(1 + Math.floor(i / 96)).padStart(2, '0')}T${String(Math.floor((i % 96) / 4)).padStart(2, '0')}:${String(((i % 96) % 4) * 15).padStart(2, '0')}`)} />
export const Empty = () => <GlassBookingSlots aria-label="Visit" today={T} slots={[]} />
export const Long = () => (
  <GlassBookingSlots aria-label="Visit" today={T} locale="de" slots={[{ value: '2026-10-19T09:00', label: 'Donaudampfschifffahrtsgesellschaftskapitänsprüfung, mündlich' }, { value: '2026-10-19T10:00', label: 'عربي 10' }]}>
    Every time is that of the place where the ship lies, whichever harbour that may be on the day, and not that of your own clock.
  </GlassBookingSlots>
)
export const Odd = () => <GlassBookingSlots aria-label="Visit" today={T} onValueChange={log('said')} slots={['nonsense', '2026-10-19T25:00', '2026-02-30T09:00', '2026-10-19T09:00:00.000Z', '2026-10-19T09:00', { value: '2026-10-19T00:00' }, { value: '2026-10-19T23:59' }, { value: '2026-10-19T10:00', disabled: true }, { value: '2026-10-20T10:00', disabled: true }, null as any].filter(Boolean)} />
export const Refusing = () => <GlassBookingSlots aria-label="Visit" today={T} slots={SOME} name="s" value="2026-10-19T09:00" onValueChange={log('said')} />
export const Late = () => {
  const [value, set] = useState<string | null>(null)
  w.other = set
  return (
    <form onChange={(e) => log('changes')((e.target as HTMLInputElement).value)}>
      <GlassBookingSlots aria-label="Visit" today={T} slots={SOME} name="s" value={value} onValueChange={(v) => setTimeout(() => set(v), 300)} />
    </form>
  )
}
export const Changing = () => {
  const [slots, set] = useState<any[]>(SOME)
  const [more, setMore] = useState<any>({})
  w.list = set
  w.more = setMore
  return <GlassBookingSlots aria-label="Visit" today={T} slots={slots} name="s" defaultValue="2026-10-21T09:30" onValueChange={log('said')} {...more} />
}
export const Loading = () => {
  const [slots, set] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  w.arrive = (list: string[]) => (set(list), setLoading(false))
  return <GlassBookingSlots aria-label="Visit" today={T} slots={slots} loading={loading} onMonthChange={log('months')} />
}
/** As the page says: `add` keeps the months there are, else only the one that is shown is there. */
const Fetching = ({ add }: { add: boolean }) => {
  const [slots, set] = useState(at('10-19', '09:00', '13:00'))
  const [loading, setLoading] = useState(false)
  return (
    <GlassBookingSlots
      aria-label="Visit"
      today={T}
      slots={slots}
      loading={loading}
      onMonthChange={(month) => {
        log('months')(month)
        setLoading(true)
        if (!add) set([])
        setTimeout(() => {
          set((all) => [...(add ? all : []), `${month}-09T09:00`, `${month}-09T10:00`])
          setLoading(false)
        }, 500)
      }}
    />
  )
}
export const FetchingMore = () => <Fetching add />
export const FetchingOne = () => <Fetching add={false} />
export const InForm = () => {
  const [off, setOff] = useState(false)
  w.off = setOff
  return (
    <GlassPanel className="w-[40rem] max-w-full p-4">
      <form
        onChange={() => log('changes')(1)}
        onSubmit={(e) => {
          e.preventDefault()
          log('sent')([...new FormData(e.currentTarget)])
        }}
      >
        <fieldset disabled={off}>
          <GlassField name="slot">
            <GlassFieldLabel>Visit</GlassFieldLabel>
            <GlassBookingSlots variant="plain" required today={T} slots={SOME} onValueChange={log('said')} className="w-full" />
            <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
          </GlassField>
        </fieldset>
        <button>Save</button>
        <button type="reset">Reset</button>
      </form>
    </GlassPanel>
  )
}
export const Off = () => (
  <>
    <GlassBookingSlots aria-label="Off" today={T} slots={SOME} disabled defaultValue="2026-10-19T09:00" name="off" />
    <GlassBookingSlots aria-label="Read" today={T} slots={SOME} readOnly defaultValue="2026-10-19T09:00" name="read" onValueChange={log('said')} />
  </>
)
export const Own = () => (
  <StrictMode>
    <GlassBookingSlots ref={(el) => void (w.root = el)} id="mine" data-mine="1" title="Mine" aria-label="Visit" today={T} slots={SOME} hourCycle={24} className="w-[44rem] rounded-2xl p-6" onKeyDown={() => log('keys')(1)} morningLabel="Early" />
  </StrictMode>
)
export const Speech = () => <GlassBookingSlots aria-label="Visit" today={T} slots={SOME} locale="ar-EG" />
export const InDialog = () => (
  <GlassDialog defaultOpen onOpenChange={log('dialog')}>
    <GlassDialogContent>
      <GlassDialogTitle>Book</GlassDialogTitle>
      <GlassBookingSlots variant="plain" aria-label="Visit" today={T} slots={SOME} />
    </GlassDialogContent>
  </GlassDialog>
)
