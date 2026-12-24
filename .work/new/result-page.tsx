import { useEffect, useState } from 'react'

import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction, type GlassResultPageProps } from '@/components/liquid-glass/glass-result-page'

type W = Window & { el?: unknown; refs?: number; pressed?: number; go?: () => void; set?: (o: Partial<GlassResultPageProps>) => void }
const w = () => window as W

const facts = (
  <GlassDescriptionList>
    <GlassDescriptionItem label="Booking">SV-2041</GlassDescriptionItem>
    <GlassDescriptionItem label="Paid">€ 412.00</GlassDescriptionItem>
  </GlassDescriptionList>
)
const ways = (
  <>
    <GlassResultPageAction onClick={() => void (w().pressed = (w().pressed ?? 0) + 1)}>To my trips</GlassResultPageAction>
    <GlassResultPageAction variant="quiet" asChild>
      <a href="#there">Print</a>
    </GlassResultPageAction>
  </>
)
export const Basic = () => (
  <GlassResultPage title="Paid" details={facts} actions={ways}>
    The receipt is on its way.
  </GlassResultPage>
)
export const Empty = () => <GlassResultPage title="Sent" />
export const Long = () => (
  <GlassResultPage kind="warning" title="Donaudampfschifffahrtsgesellschaftskapitän has got your booking, but not all of it" details={facts} actions={ways}>
    {'Two of the four seats are on the train after. '.repeat(6)}
  </GlassResultPage>
)
/** `set` gives other props. */
export function Driven() {
  const [more, put] = useState<Partial<GlassResultPageProps>>({ kind: 'pending', title: 'Waiting' })
  useEffect(() => void (w().set = (o) => put((was) => ({ ...was, ...o }))), [])
  return (
    <GlassResultPage
      ref={(el) => void (el && ((w().el = el), (w().refs = (w().refs ?? 0) + 1)))}
      id="mine"
      title=""
      {...more}
    />
  )
}
/** A long form, and the result in its place. */
export function Sent() {
  const [sent, setSent] = useState(false)
  if (sent)
    return (
      <>
        <GlassResultPage autoFocus title="Sent" className="py-6">
          We write within a day.
        </GlassResultPage>
        <div className="h-[2400px]" />
      </>
    )
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setSent(true)
      }}
    >
      <div className="h-[1600px]" />
      <button>Send</button>
      <div className="h-[1600px]" />
    </form>
  )
}
export const InPanel = () => (
  <GlassPanel className="w-80 p-2">
    <GlassResultPage size="md" kind="error" title="Refused" actions={ways}>
      Nothing was paid.
    </GlassResultPage>
  </GlassPanel>
)
export const Kinds = () => (
  <div className="flex flex-wrap">
    {(['done', 'pending', 'warning', 'error'] as const).map((kind) => (
      <GlassResultPage key={kind} kind={kind} title={kind} className="w-52" />
    ))}
  </div>
)
/** "Try again" goes with the error; the answer comes after 300 ms. */
export function Again() {
  const [kind, setKind] = useState<'error' | 'pending' | 'done'>('error')
  const go = () => {
    setKind('pending')
    setTimeout(() => setKind('done'), 300)
  }
  useEffect(() => void (w().go = go), [])
  return (
    <>
      <GlassResultPage kind={kind} title={{ error: 'Refused', pending: 'Waiting', done: 'Paid' }[kind]} actions={kind === 'error' && <GlassResultPageAction onClick={go}>Try again</GlassResultPageAction>} />
      <button id="else">Elsewhere</button>
    </>
  )
}
