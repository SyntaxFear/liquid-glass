import { useEffect, useRef, useState } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger, GlassAccordionClose } from '@/components/liquid-glass/glass-accordion'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetClose, GlassSheetFooter } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import VideoDemo from '@/docs/demos/glass-video-player-basic'
const w = window as any
const Page = ({ children, className = '' }: any) => <main className={`min-h-dvh bg-stage p-4 text-neutral-900 dark:text-white ${className}`}>{children}</main>
const Bin = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>
const people = ['Ana Beridze', 'Kwame Mensah', 'Yuki Tanaka', 'Maximiliane Oberhauser-Schmidt', 'Ingrid Dahl']
export function Trip() {
  const [tab, setTab] = useState('plan'), [rows, set] = useState(people), [all, setAll] = useState(false), [tour, setTour] = useState(false), [day, setDay] = useState<any>('2027-03-04T09:30')
  const take = (n: string) => { const was = rows; set((r) => r.filter((x) => x !== n)); toast(`${n} removed`, { description: 'They can still see the plan.', cancel: { label: 'Dismiss' }, action: { label: 'Undo', onAction: () => set(was) } } as any) }
  return <Page className="flex flex-col gap-5">
    <h1 className="text-2xl font-semibold">Kazbek on foot</h1>
    <GlassTabs aria-label="Trip" className="w-full" value={tab} onValueChange={setTab} options={[{ value: 'plan', label: 'Plan' }, { value: 'people', label: 'Participants' }, { value: 'money', label: 'Expenses' }, { value: 'docs', label: 'Documents' }]} />
    <GlassTabs aria-label="Trip bare" surface="liquid" size="lg" value={tab} onValueChange={setTab} options={[{ value: 'plan', label: 'Plan' }, { value: 'people', label: <>People <b data-n="">3</b></> }, { value: 'money', label: 'Money' }]} />
    <GlassItemGroup id="who" aria-label="People">{rows.map((n) => <GlassItem key={n} media={<GlassAvatar name={n} size="lg" aria-hidden />} title={n} description="Coming, with a tent for two" meta="9:41" onClick={() => { w.open = n }} swipeActions={[{ label: 'Remove', icon: <Bin />, tone: 'red', removes: true, onSelect: () => take(n) }, { label: 'Write', icon: <Bin />, onSelect: () => { w.wrote = n } }]} />)}</GlassItemGroup>
    <div className="flex flex-wrap gap-3">
      <GlassSheet><GlassSheetTrigger asChild><GlassButton id="when">When</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>When do we leave?</GlassSheetTitle><Switch label="All day" checked={all} onChange={setAll} /><GlassDateReel aria-label="Start" mode={all ? 'date' : 'datetime'} value={day} onValueChange={setDay} /><p data-day="">{day}</p><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose variant="solid">Save the day</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassButton onClick={() => setTour(true)}>Show me</GlassButton>
      <GlassActionButton id="book" pendingLabel="Booking the hut" successLabel="Booked" errorLabel="Not booked" onAction={() => new Promise((r) => setTimeout(r, 1500))}>Book the hut</GlassActionButton>
    </div>
    <GlassAccordion variant="tiles">{[['a', 'What do I bring?', 'A tent, a torch and boots that you have walked in.'], ['b', 'Datenschutzgrundverordnung und Aufenthaltsgenehmigung', 'Only for the border zone.'], ['c', 'What if it rains?', 'Then we wait in the hut for a day.']].map(([v, t, c]) => <GlassAccordionItem key={v} value={v}><GlassAccordionTrigger>{t}</GlassAccordionTrigger><GlassAccordionContent>{c}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>
    <GlassAccordion><GlassAccordionList aria-label="More">{[['a', 'Getting there', 'The jeep leaves at six from the hotel.'], ['b', 'Money', 'Everyone pays a share.'], ['c', 'A doctor on the way and what it costs', 'Ingrid is one.']].map(([v, t, c]) => <GlassAccordionItem key={v} value={v}><GlassAccordionTrigger>{t}</GlassAccordionTrigger><GlassAccordionContent><p>{c}</p></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList><GlassAccordionClose aria-label="Close" className="absolute end-0 top-0" /></GlassAccordion>
    <GlassTour open={tour} onOpenChange={setTour} steps={[{ title: 'Your trip', content: 'Three things are worth knowing.' }, { target: '#who', title: 'Who comes', content: 'Draw a row aside to write or to remove.' }, { target: '#book', title: 'The hut', content: 'Book it before May.' }]} />
    <GlassToaster />
  </Page>
}
export function Write() {
  const [sent, set] = useState('')
  return <Page><GlassForm onSubmit={(d: any) => { const f = d instanceof FormData ? Object.fromEntries(d) : d; set(JSON.stringify(f)) }} className="flex flex-col gap-4">
    <GlassField name="title"><GlassFieldLabel>Title</GlassFieldLabel><GlassInput required /></GlassField>
    <GlassField name="text"><GlassFieldLabel>Report</GlassFieldLabel><GlassRichTextEditor aria-label="Report" required /></GlassField>
    <GlassButton type="submit">Send the report</GlassButton></GlassForm><pre id="sent" className="mt-4 text-xs whitespace-pre-wrap">{sent}</pre></Page>
}
const words = 'The road goes up from Stepantsminda, past the church, and then along the river. You can walk it in five hours, six with a pack. **Water** is at two places on the way. '
export function Chat() {
  const [list, set] = useState<any[]>([{ me: 1, t: 'How far is the hut?' }, { t: words }, { me: 1, t: 'And the way down?' }, { t: words + words }]), [run, setRun] = useState(false)
  const timer = useRef<any>(null)
  const stop = () => { clearInterval(timer.current); setRun(false) }
  const send = ({ text }: any) => { set((l) => [...l, { me: 1, t: text }, { t: '' }]); setRun(true); let n = 0; const full = (words + '\n\n').repeat(8); timer.current = setInterval(() => { n += 14; set((l) => [...l.slice(0, -1), { t: full.slice(0, n) }]); if (n > full.length) stop() }, 60) }
  return <main className="flex h-dvh flex-col gap-2 bg-stage p-3 text-neutral-900 dark:text-white"><GlassMessageScroller aria-label="Chat" className="min-h-0 flex-1">{list.map((m, i) => m.me ? <GlassMessage key={i} from="me">{m.t}</GlassMessage> : <GlassMessage key={i} name="Guide" variant="plain" streaming={run && i === list.length - 1}>{m.t.split('\n\n').map((p: string, k: number) => <p key={k}>{p}</p>)}</GlassMessage>)}</GlassMessageScroller>
    <GlassPromptInput aria-label="Ask" running={run} onStop={stop} onSend={send} commands={[{ value: 'clear', label: 'clear', description: 'Empty the chat', onSelect: () => { w.ran = (w.ran ?? 0) + 1 } }, { value: 'map', label: 'map', description: 'Show the way', text: 'Show me the map' }] as any} mentions={people.map((p) => ({ value: p, label: p })) as any} suggestions={['Where do we sleep?', 'What does it cost?']} /></main>
}
export function Video() { return <Page className="flex flex-col gap-6"><VideoDemo /><GlassCard className="p-4"><p className="pb-3">The boat</p><VideoDemo /></GlassCard></Page> }
