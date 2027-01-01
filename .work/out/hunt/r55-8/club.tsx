'use client'
// A running club on a phone: the week, the talk, me. A sheet plans a run.
import { Fragment, useEffect, useRef, useState } from 'react'
import { GlassAttachment } from '@/components/liquid-glass/glass-attachment'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBarChart } from '@/components/liquid-glass/glass-chart'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLightbox } from '@/components/liquid-glass/glass-lightbox'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={d} /></svg>
const tabs = [{ value: 'week', label: 'Week', icon: <I d="M4 6h16v14H4zM4 10h16" /> }, { value: 'talk', label: 'Talk', icon: <I d="M4 5h16v11H9l-5 4z" /> }, { value: 'me', label: 'Me', icon: <I d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-5 16-5 16 0" /> }] as const
const first: GlassEventCalendarEvent[] = [{ value: 'a', label: 'Slow ten', start: '2026-12-29T18:00', end: '2026-12-29T19:10', tone: 'green' }, { value: 'b', label: 'Hills', start: '2026-12-31T07:00', end: '2026-12-31T08:00', tone: 'orange', locked: true }]
type M = { id: number; text?: string; name?: string; file?: string; status?: any; mood?: string }
const old: M[] = [{ id: 1, name: 'Ana Beridze', text: 'Who is there on Thursday?' }, { id: 2, text: 'I am.' }, { id: 3, name: 'Kofi Mensah', file: 'route.jpg' }, { id: 4, name: 'Ana Beridze', text: 'The hills are dark at seven. Bring a lamp, and something warm for the top, where the wind comes round the church.' }]
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#bcd4c0"/><path d="M0 300L200 120l160 120 90-70 150 130v100H0z" fill="#4f7a5a"/></svg>')}`
export function App() {
  const [tab, setTab] = useState<'week' | 'talk' | 'me'>('week'), [events, setEvents] = useState<GlassEventCalendarEvent[] | null>(null), [plan, setPlan] = useState(false), [emoji, setEmoji] = useState('🏃'), [when, setWhen] = useState<string | null>('2027-01-02T09:00')
  const [talk, setTalk] = useState(old), [busy, setBusy] = useState(false), [answers, setAnswers] = useState<any>(null), [stars, setStars] = useState<number | null>(null), sent = useRef(0), asks = useRef(0)
  useEffect(() => { void wait(900).then(() => setEvents(first)) }, [])
  const send = async ({ text, files }: any) => { const id = Date.now(); const fails = sent.current++ === 0; setTalk((t) => [...t, { id, text: text || undefined, file: files[0]?.file.name, status: 'sending' }]); await wait(600); setTalk((t) => t.map((m) => (m.id === id ? { ...m, status: fails ? 'failed' : 'sent' } : m))); if (fails) return; setBusy(true); await wait(1200); setBusy(false); setTalk((t) => [...t, { id: id + 1, name: 'Kofi Mensah', text: 'See you there.' }]) }
  const again = async (id: number) => { setTalk((t) => t.map((m) => (m.id === id ? { ...m, status: 'sending' } : m))); await wait(500); setTalk((t) => t.map((m) => (m.id === id ? { ...m, status: 'sent' } : m))) }
  return <div className="min-h-screen bg-[#eef3ee] text-neutral-900 dark:bg-[#10140f] dark:text-white"><GlassNavbar><GlassNavbarBrand href="#">Early Legs</GlassNavbarBrand></GlassNavbar>
    <GlassTabBar items={tabs} value={tab} onValueChange={setTab} aria-label="Club" className="fixed! bottom-4 left-1/2 z-20 -translate-x-1/2">
      <GlassTabBarPanel value="week" className="mx-auto max-w-2xl p-4 pb-32">{events ? <GlassEventCalendar events={events} onEventsChange={setEvents} now="2026-12-30T10:00" weekStartsOn={1} hourCycle={24} defaultView="agenda" className="h-[28rem]" /> : <GlassSkeleton className="h-[28rem] w-full" />}
        <div className="mt-4 flex items-center justify-between gap-3"><p className="text-sm">Coming on Thursday</p><GlassAvatarGroup max={3} total={9} onMoreClick={() => toast('Nine of us')}>{['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Lena Fischer'].map((n) => <GlassAvatar key={n} name={n} />)}</GlassAvatarGroup></div>
        <GlassFloatingActionButton extended label="Plan a run" icon={<I d="M12 5v14M5 12h14" />} onClick={() => setPlan(true)} className="bottom-24" /></GlassTabBarPanel>
      <GlassTabBarPanel value="talk" className="mx-auto flex h-[calc(100dvh-4rem)] max-w-2xl flex-col gap-3 p-4 pb-28"><GlassLightbox><GlassMessageScroller aria-label="Talk" className="min-h-0 flex-1"><GlassMarker sticky>Today</GlassMarker>{talk.map((m) => <Fragment key={m.id}><GlassMessage from={m.name ? 'them' : 'me'} name={m.name} status={m.status} onRetry={() => again(m.id)} avatar={m.name && <GlassAvatar name={m.name} aria-hidden />} attachments={m.file ? <GlassAttachment file={{ name: m.file }} src={pic} alt="The route over the hill" className="h-28 w-40" /> : undefined}>{m.text}</GlassMessage></Fragment>)}{busy && <GlassMessage key="b" streaming name="Kofi Mensah" />}</GlassMessageScroller></GlassLightbox><div className="flex items-end gap-2"><GlassEmojiPicker aria-label="Mood" onEmojiSelect={(e: string) => send({ text: e, files: [] })}>{'🙂'}</GlassEmojiPicker><GlassPromptInput placeholder="Write to the club" accept="image/*" onSend={send} className="min-w-0 flex-1" /></div></GlassTabBarPanel>
      <GlassTabBarPanel value="me" className="mx-auto grid max-w-2xl grid-cols-[minmax(0,1fr)] gap-6 p-4 pb-32"><GlassStatGroup aria-label="This year"><GlassStat label="Runs" value={61 + (events?.length ?? 0) - 2} change={0.12} /><GlassStat label="Kilometres" value={612} change={-0.03} /></GlassStatGroup><GlassBarChart aria-label="Kilometres a month" data={['2026-09-01', '2026-10-01', '2026-11-01', '2026-12-01'].map((m, i) => ({ m, km: [40, 62, 55, 71][i] }))} x="m" series={[{ key: 'km', label: 'Kilometres' }]} height={180} />
        <div><p className="mb-2 text-sm">How was Tuesday?</p><GlassRating aria-label="How was Tuesday?" value={stars} onValueChange={setStars} /></div>
        {answers ? <GlassButton onClick={() => setAnswers(null)}>Answer again</GlassButton> : <GlassQuestionnaire aria-label="About your running" questions={[{ id: 'why', title: 'Why do you run?', required: true, options: [{ value: 'air', label: 'For the air' }, { value: 'race', label: 'For a race' }], other: true }, { id: 'far', type: 'scale', title: 'How far on a good day?', minLabel: 'Round the block', maxLabel: 'To the sea' }, { id: 'note', type: 'text', title: 'Anything that hurts?' }]} onComplete={async (a) => { await wait(500); if (!asks.current++) throw new Error('away'); setAnswers(a); toast.success('Thank you') }} />}</GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet open={plan} onOpenChange={setPlan}><GlassSheetContent><GlassSheetTitle>Plan a run</GlassSheetTitle><GlassForm className="flex min-h-0 flex-col" onSubmit={async ({ name }: any) => { await wait(400); if (/hills/i.test(name)) return { name: 'There is one of that name.' }; setEvents((e) => [...(e ?? []), { value: 'n' + Date.now(), label: `${emoji} ${name}`, start: when!, end: when!.slice(0, 11) + String(Math.min(23, +when!.slice(11, 13) + 1)).padStart(2, '0') + ':00', tone: 'blue' }]); setPlan(false); toast.success('It is in the week') }}><GlassSheetBody className="grid grid-cols-[minmax(0,1fr)] gap-4"><div className="flex items-end gap-2"><GlassEmojiPicker aria-label="Sign" onEmojiSelect={setEmoji}>{emoji}</GlassEmojiPicker><GlassField name="name" className="min-w-0 flex-1"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /></GlassField></div><GlassDateReel aria-label="When" value={when} onValueChange={setWhen} minuteStep={15} /><GlassField name="note"><GlassFieldLabel>What to bring</GlassFieldLabel><GlassTextarea rows={2} className="w-full" /></GlassField></GlassSheetBody><GlassFormMessage /><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassFormSubmit>Put it in</GlassFormSubmit></GlassSheetFooter></GlassForm></GlassSheetContent></GlassSheet>
    <output data-state="" className="hidden">{JSON.stringify({ tab, events: events?.map((e) => e.label + ' ' + e.start), plan, emoji, when, talk: talk.length, last: talk.at(-1)?.status ?? talk.at(-1)?.text, stars, answers })}</output><GlassToaster /></div>
}
