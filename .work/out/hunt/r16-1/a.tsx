import { useEffect, useState } from 'react'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassAttachment } from '@/components/liquid-glass/glass-attachment'
import { GlassDescriptionList, GlassDescriptionItem } from '@/components/liquid-glass/glass-description-list'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent, GlassAccordionList } from '@/components/liquid-glass/glass-accordion'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const A: any = {}
const q = new URLSearchParams(location.search).get('at') ?? ''
const M = ({ children }: any) => <GlassMessage from="me">{children}</GlassMessage>
const Cb: any = Checkbox, Sw: any = Switch, It: any = GlassItem, Rt: any = GlassRating, At: any = GlassAttachment, Ap: any = GlassAudioPlayer
export function Bubble() {
  return <div className="grid grid-cols-2 gap-6 bg-stage p-6 text-neutral-900 dark:text-white"><div className="flex flex-col gap-3">
    <M>Upload <Progress label="Photos" value={40} showValue /></M>
    <M><Cb defaultChecked>Bring water</Cb></M>
    <M><Sw defaultChecked label="Silent" /></M>
    <M><RangeSlider label="Light" defaultValue={40} showValue /></M>
    <M><Rt defaultValue={3} aria-label="Stars" /> three stars</M>
    <M><GlassStatusDot tone="green">Live</GlassStatusDot></M>
    <M>Run <code>pnpm dev</code> then <a href="#x">open it</a></M>
    <M><GlassProse><p>A <mark>mark</mark> and <code>code</code></p><blockquote>quoted</blockquote><ul><li>one</li></ul></GlassProse></M>
  </div><div className="flex flex-col gap-3">
    <M><GlassCodeBlock language="ts" code={'const a = 1 // one\nexport function b() { return "x" }'} /></M>
    <M><GlassDescriptionList><GlassDescriptionItem label="From">Tbilisi</GlassDescriptionItem><GlassDescriptionItem label="To">Kutaisi</GlassDescriptionItem></GlassDescriptionList></M>
    <M><GlassItemGroup><It title="Ana" description="Host" /></GlassItemGroup></M>
    <M><GlassCard className="p-4">A card in it</GlassCard></M>
    <M><GlassPanel className="p-4">A panel in it</GlassPanel></M>
    <M><GlassButton size="sm">Reply</GlassButton> <GlassSoftButton size="sm">Soft</GlassSoftButton> <GlassBadge>New</GlassBadge></M>
    <M><At file={{ name: 'plan.pdf', type: 'application/pdf', size: 12345 }} /></M>
    <GlassMessage from="me" reactions={[{ emoji: '👍', count: 2, mine: true }]} attachments={<At file={{ name: 'plan.pdf', type: 'application/pdf', size: 12345 }} />}>See it</GlassMessage>
    <M><div className="rounded-lg bg-white p-2 text-neutral-900"><GlassItemGroup variant="bare"><It title="On white" description="quiet words" /></GlassItemGroup></div></M>
    <GlassMessage from="me" bubbleClassName="bg-yellow-200 text-black">Yellow <Progress label="Photos" value={40} showValue /></GlassMessage>
  </div></div>
}
const Pop = ({ n, children, className }: any) => <GlassPopover><GlassPopoverTrigger>{n}</GlassPopoverTrigger><GlassPopoverContent className={className}>{children}</GlassPopoverContent></GlassPopover>
const T2 = () => { const [t, s] = useState('Presets'); return <><GlassTabs aria-label="how" size="sm" value={t} onValueChange={s} options={['Presets', 'Custom'].map((v) => ({ value: v, label: v }))} />{t === 'Custom' ? <GlassCalendar aria-label="d" /> : <p>Pick one of the ranges that we have made for you.</p>}</> }
export const pops: any = {
  one: <GlassCalendar aria-label="d" />,
  title: <><GlassPopoverTitle>When shall we send it to you?</GlassPopoverTitle><GlassPopoverDescription>Orders before noon go out on the same day, all others on the next.</GlassPopoverDescription><GlassCalendar aria-label="d" /><div className="flex gap-2"><GlassPopoverClose>Cancel</GlassPopoverClose><GlassPopoverClose variant="solid">Set the date</GlassPopoverClose></div></>,
  two: <GlassCalendar aria-label="d" mode="range" months={2} />,
  week: <GlassCalendar aria-label="d" weekNumbers />,
  field: <><GlassField name="n"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField><GlassField name="d"><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker /></GlassField></>,
  tabs: <T2 />,
  reel: <GlassDateReel intro={false} mode="date" />,
  nest: <><p>Outer</p><Pop n="inner"><GlassCalendar aria-label="d" /></Pop></>,
  wide: <GlassCalendar aria-label="d" className="w-full" />,
}
export function Pops() { return <div className="flex min-h-[700px] items-start justify-center bg-stage p-6 text-neutral-900 dark:text-white"><Pop n="Open" className={new URLSearchParams(location.search).get('lang') === 'en' ? undefined : 'w-96'}>{pops[q]}</Pop></div> }
export function Acc() {
  const rows: any = { mail: <>konstantinos.papadopoulos@example-company.com <GlassBadge>Admin</GlassBadge></>, two: <><span>konstantinos.papadopoulos@example-company.com</span><span className="text-xs opacity-60">Admin</span></>, de: <><span>Datenschutzgrundverordnung und Aufenthaltsgenehmigung</span><span className="text-xs opacity-60">Neu</span></>, num: <>Notifications ({3})</>, col: <span className="flex flex-col"><span>Shipping</span><span className="text-xs">2 to 4 days</span></span>, ico: <><svg viewBox="0 0 24 24" className="size-5"><circle cx="12" cy="12" r="8" /></svg>konstantinos.papadopoulos@example-company.com</>, price: <><span className="flex-1">Subscription for the whole family</span><span>€1,299.00</span></>, url: <>{'https://example-company.com/a/very/long/address/of/one'} <span>open</span></> }
  const V: any = q || undefined
  const items = Object.entries(rows).map(([k, v]: any) => <GlassAccordionItem key={k} value={k}><GlassAccordionTrigger>{v}</GlassAccordionTrigger><GlassAccordionContent>Text</GlassAccordionContent></GlassAccordionItem>)
  return <div className="bg-stage p-4 text-neutral-900 dark:text-white">{V === 'tiles' ? <GlassAccordion variant="tiles">{items}</GlassAccordion> : <GlassAccordion><GlassAccordionList aria-label="x">{items}</GlassAccordionList></GlassAccordion>}</div>
}
const long = Array.from({ length: 40 }, (_, i) => `Line ${i} of an answer that goes on for a while and says a good deal.`).join('\n\n')
export function Chat() {
  const [n, s] = useState(0)
  const [go, setGo] = useState(false)
  useEffect(() => { if (!go) return; const t = setInterval(() => s((x) => Math.min(long.length, x + 12)), 40); return () => clearInterval(t) }, [go])
  return <div className="flex w-96 flex-col gap-3 p-4"><GlassMessageScroller aria-label="c" className="h-80"><>{[0, 1, 2, 3].map((i) => <GlassMessage key={i} from={i % 2 ? 'me' : 'them'}>Words {i}</GlassMessage>)}</><GlassMessage key="q" from="me">Tell me</GlassMessage>{go && <GlassMessage key="a" variant="plain" name="Guide" streaming={n < long.length}>{long.slice(0, n)}</GlassMessage>}</GlassMessageScroller>
    <button id="go" onClick={() => setGo(true)}>go</button><input id="in" /></div>
}
