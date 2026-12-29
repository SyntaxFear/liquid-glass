import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'

export function Form() {
  const [step, setStep] = useState<'form' | 'pending' | 'error' | 'done'>('form')
  const send = () => { setStep('pending'); setTimeout(() => setStep((s) => (s === 'pending' ? ((window as any).fail ? 'error' : 'done') : s)), 700) }
  if (step === 'form')
    return (
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); send() }}>
        {Array.from({ length: 12 }, (_, i) => <GlassInput key={i} aria-label={`F${i}`} />)}
        <GlassButton type="submit">Pay</GlassButton>
      </form>
    )
  return (
    <GlassResultPage autoFocus kind={step} title={{ pending: 'Waiting for your bank', error: 'Your card was refused', done: 'Paid' }[step]}
      details={step !== 'pending' && <GlassDescriptionList><GlassDescriptionItem label="Booking" copy>SV-2041</GlassDescriptionItem></GlassDescriptionList>}
      actions={step === 'error' ? <><GlassResultPageAction onClick={() => { (window as any).fail = false; send() }}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setStep('form')}>Back</GlassResultPageAction></> : step === 'done' && <GlassResultPageAction asChild><a href="#trips">To my trips</a></GlassResultPageAction>}>
      <p>We tell you by mail.</p>
    </GlassResultPage>
  )
}
export function InDialog() {
  const [paid, setPaid] = useState(false)
  return (
    <GlassDialog><GlassDialogTrigger>Pay</GlassDialogTrigger><GlassDialogContent>
      <GlassDialogTitle>Payment</GlassDialogTitle>
      <GlassResultPage size="md" kind={paid ? 'done' : 'warning'} title={paid ? 'Paid' : 'One more thing'} details={<GlassDescriptionList variant="bare"><GlassDescriptionItem label="Amount">€ 412.00</GlassDescriptionItem></GlassDescriptionList>} actions={<GlassResultPageAction onClick={() => setPaid(true)}>Go on</GlassResultPageAction>}>Say yes.</GlassResultPage>
    </GlassDialogContent></GlassDialog>
  )
}
const star = <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 7h7l-6 4 3 8-7-5-7 5 3-8-6-4h7z" /></svg>
const ICONS = [...['sun', 'moon', 'cloud-rain', 'snow'].map((name) => ({ name, icon: star, group: 'Weather' })), ...['home', 'bank', 'tent', 'ShoppingCartIcon', 'volume2'].map((name) => ({ name, icon: star, group: 'Places', keywords: ['stay'] })), ...Array.from({ length: 60 }, (_, i) => ({ name: `thing-${i}`, icon: star, group: 'Things' }))]
export function Pick() {
  const [sent, setSent] = useState('')
  const [icons, setIcons] = useState<typeof ICONS>([])
  const [log, setLog] = useState<string[]>([])
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}>
      <div className="flex items-center gap-3">
        <GlassInput aria-label="Name" name="n" defaultValue="Trip" />
        <GlassIconPicker icons={ICONS} name="plain" aria-label="Icon" defaultValue="sun" onValueChange={(v) => setLog((l) => [...l, String(v)])} />
        <GlassEmojiPicker />
        <GlassButton>Go</GlassButton>
      </div>
      <GlassField name="icon"><GlassFieldLabel>Folder icon</GlassFieldLabel><GlassIconPicker icons={icons} required /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField>
      <GlassIconPicker icons={ICONS} asChild aria-label="Other"><GlassSoftButton>Change</GlassSoftButton></GlassIconPicker>
      <button type="button" data-load onClick={() => setIcons(ICONS)}>load</button>
      <button type="submit" data-send>send</button><button type="reset" data-reset>reset</button>
      <output data-sent>{sent}</output><output data-log>{log.join()}</output>
    </form>
  )
}
export function PickDialog() {
  return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>New folder</GlassDialogTitle><div className="flex gap-2"><GlassIconPicker icons={ICONS} aria-label="Icon" /><GlassInput aria-label="Name" className="flex-1" /></div></GlassDialogContent></GlassDialog>
}
export function Panel1() { return <GlassIconPanel icons={ICONS} defaultValue="thing-50" className="h-80" /> }
export function Clock() {
  const [at, setAt] = useState(Date.UTC(2026, 0, 1, 11, 59, 58))
  const [h12, setH] = useState(true)
  const [zone, setZone] = useState('UTC')
  return (
    <div className="flex flex-col items-start gap-4">
      <GlassFlipClock data-a at={at} seconds timeZone={zone} hour12={h12} label="Here" />
      <GlassFlipClock data-b at={at} timeZone="Asia/Tokyo" locale="zh-CN" hour12 size="sm" />
      <GlassFlipClock data-c at={at} timeZone="UTC" className="w-full max-w-md" />
      <button data-tick onClick={() => setAt((a) => a + 1000)}>tick</button><button data-h onClick={() => setH(!h12)}>h</button><button data-z onClick={() => setZone('Asia/Tokyo')}>z</button>
    </div>
  )
}
export function Tickets() {
  const [s, setS] = useState<'valid' | 'used'>('valid')
  const d = [{ label: 'Date', value: 'Sat, 14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }, { label: 'Guest', value: 'Maria Papadopoulou' }]
  return (
    <div className="flex flex-col gap-4">
      <GlassTicket title="Night of the Tides" description="Harbour Hall" details={d} code="https://harbourhall.example/t/48213" number="NT-48213" status={s} className="max-w-lg"><GlassSoftButton onClick={() => setS('used')}>Use</GlassSoftButton></GlassTicket>
      <GlassPanel className="p-4"><GlassTicket title="Short" number="A1" details={d.slice(0, 2)} /></GlassPanel>
      <GlassTicket variant="glass" title="Glass" details={d} code="x" number="1" className="max-w-lg" status="expired" />
      <Glyph name="check" className="size-4" />
    </div>
  )
}
