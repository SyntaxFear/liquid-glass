import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassResultPage, GlassResultPageAction, type GlassResultPageProps } from '@/components/liquid-glass/glass-result-page'
export { default as Basic } from '@/docs/demos/glass-result-page-basic'
export { default as InPanel } from '@/docs/demos/glass-result-page-panel'
const w = () => (typeof window === 'undefined' ? {} : window) as any
export const Usage = () => { const [paid, set] = useState(false); w().pay = () => set(true); const order = { paid, number: 'SV-2041', sum: '€ 412' }; return (
<GlassResultPage
  kind={order.paid ? 'done' : 'pending'}
  title={order.paid ? 'You are going to Svaneti' : 'Waiting for your bank'}
  details={
    <GlassDescriptionList>
      <GlassDescriptionItem label="Booking" copy>{order.number}</GlassDescriptionItem>
      <GlassDescriptionItem label="Paid">{order.sum}</GlassDescriptionItem>
    </GlassDescriptionList>
  }
  actions={<GlassResultPageAction asChild><a href="#trips">To my trips</a></GlassResultPageAction>}
>
  The tickets are on their way to your mail.
</GlassResultPage>) }
export const Any = () => { const [p, set] = useState<Partial<GlassResultPageProps>>({}); w().setP = set; return <GlassResultPage key={JSON.stringify(p)} title="Went well" id="rp" data-x="1" ref={(e) => { w().ref = e?.tagName }} actions={<><GlassResultPageAction onClick={() => { w().hit = 1 }}>Go</GlassResultPageAction><GlassResultPageAction variant="quiet">Other</GlassResultPageAction></>} {...p} {...((p as any).art ? { art: <img id="art" alt="" width={50} height={50} /> } : {})} {...((p as any).icon ? { icon: <svg id="ic" viewBox="0 0 9 9" /> } : {})}>More</GlassResultPage> }
export const Pay = () => { const [s, set] = useState<'form' | 'busy' | 'ok' | 'no'>('form'); w().set = set; return s === 'form' ? <form onSubmit={(e) => { e.preventDefault(); set('busy') }}><div className="h-[900px]">long</div><GlassInput aria-label="card" /><GlassButton type="submit">Pay</GlassButton></form> : <GlassResultPage autoFocus kind={s === 'busy' ? 'pending' : s === 'ok' ? 'done' : 'error'} title={s === 'busy' ? 'Paying' : s === 'ok' ? 'Paid' : 'Nothing was paid'} actions={s === 'no' ? <GlassResultPageAction onClick={() => set('form')}>Try again</GlassResultPageAction> : undefined}>Line</GlassResultPage> }
export const Dia = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle className="sr-only">Order</GlassDialogTitle><GlassResultPage size="md" kind="warning" title="Sent, but late" details={<GlassDescriptionList variant="bare"><GlassDescriptionItem label="Paid">1</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction>Fine</GlassResultPageAction><GlassResultPageAction variant="quiet">Help</GlassResultPageAction></>}>Text</GlassResultPage></GlassDialogContent></GlassDialog>
