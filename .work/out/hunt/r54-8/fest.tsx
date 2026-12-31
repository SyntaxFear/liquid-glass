'use client'
// A festival's helpers: my shifts, who is free, the crew's talk, how it was.
import { useEffect, useRef, useState } from 'react'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const tabs = [{ value: 'shifts', label: 'Shifts', icon: <Glyph name="calendar" /> }, { value: 'plan', label: 'Plan', icon: <Glyph name="search" /> }, { value: 'crew', label: 'Crew', icon: <Glyph name="check" /> }, { value: 'me', label: 'Me', icon: <Glyph name="plus" /> }]
type Shift = { id: string; name: string; at: string; done: boolean }
const start: Shift[] = [['gate', 'East gate', '14:00'], ['bar', 'The small bar', '18:00'], ['stage', 'Second stage', '20:30'], ['tents', 'Tents', '23:00']].map(([id, name, at]) => ({ id: id!, name: name!, at: at!, done: false }))
const talk = ['Who has the keys to the gate?', 'I do. By the well.', 'Rain at nine, they say.', 'We have forty ponchos.', 'And the bar is out of ice.', 'I bring some.', 'The band is here', 'All nine of them', 'Where do they sleep?', 'Tent four.'].map((text, i) => ({ id: i, text, me: i % 3 === 1, react: null as string | null }))
export function App() {
  const [tab, setTab] = useState('shifts'); const [shifts, setShifts] = useState<Shift[]>([]); const [loaded, setLoaded] = useState(false); const [show, setShow] = useState('all'); const [banner, setBanner] = useState(true); const [msgs, setMsgs] = useState(talk); const [typing, setTyping] = useState(false); const [ask, setAsk] = useState(false); const [stars, setStars] = useState<number | null>(null); const [loud, setLoud] = useState(40); const [answers, setAnswers] = useState<any>(null); const failed = useRef(false)
  const [events, setEvents] = useState<any[]>([{ value: 'gate', label: 'East gate', start: '2027-01-02T14:00', end: '2027-01-02T16:00' }, { value: 'bar', label: 'The small bar', start: '2027-01-02T18:00', end: '2027-01-02T20:00', tone: 'orange' }])
  useEffect(() => { const t = setTimeout(() => { setShifts(start); setLoaded(true) }, 800); return () => clearTimeout(t) }, [])
  const mark = (id: string, p: Partial<Shift>) => setShifts((l) => l.map((s) => (s.id === id ? { ...s, ...p } : s)))
  const drop = (id: string) => { const was = shifts; setShifts(shifts.filter((s) => s.id !== id)); toast('Given back', { action: { label: 'Undo', onAction: () => setShifts(was) } }) }
  const seen = shifts.filter((s) => show === 'all' || (show === 'done') === s.done); const done = shifts.filter((s) => s.done).length
  const send = async ({ text }: any) => { if (text === 'fail' && !failed.current) { failed.current = true; await wait(300); throw new Error('No net') } setMsgs((m) => [...m, { id: Date.now(), text, me: true, react: null }]); setTimeout(() => setTyping(true), 400); setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { id: Date.now(), text: 'Good.', me: false, react: null }]) }, 1500) }
  return <><main className="mx-auto max-w-lg p-4 pb-32">{banner && <GlassBanner dismissible onDismiss={() => setBanner(false)}>Rain from nine on.</GlassBanner>}
    <GlassTabBar aria-label="Helpers" items={tabs} value={tab} onValueChange={(v) => setTab(v)} className="fixed inset-x-0 bottom-4 z-10 mx-auto">
      <GlassTabBarPanel value="shifts" className="grid grid-cols-[minmax(0,1fr)] gap-4"><div className="flex items-center justify-between"><GlassToggleGroup aria-label="Show" value={show} onValueChange={(v: any) => v && setShow(v)}><GlassToggleGroupItem value="all">All</GlassToggleGroupItem><GlassToggleGroupItem value="todo">To do</GlassToggleGroupItem><GlassToggleGroupItem value="done">Done</GlassToggleGroupItem></GlassToggleGroup><GlassProgressCircle aria-label="Done" value={shifts.length ? (done / shifts.length) * 100 : 0} /></div>
        {!loaded ? <p>Loading</p> : seen.length ? <GlassItemGroup aria-label="Shifts">{seen.map((s) => <GlassItem key={s.id} title={s.name} description={s.done ? 'Done' : 'With two others'} meta={s.at} onClick={() => mark(s.id, { done: !s.done })} swipeActions={[{ label: 'Give back', tone: 'red', removes: true, onSelect: () => drop(s.id) }, { label: s.done ? 'Not done' : 'Done', tone: 'blue', onSelect: () => mark(s.id, { done: !s.done }) }] as any} />)}</GlassItemGroup> : <GlassEmptyState size="sm" title="Nothing here" actions={<GlassEmptyStateAction onClick={() => setShow('all')}>Show all</GlassEmptyStateAction>} />}
        <GlassCarousel aria-label="Tonight" slideSize="220px"><GlassCarouselSlides>{['#c8553d', '#2f6f8f', '#4f9d69', '#7e22ce'].map((c, i) => <GlassCarouselItem key={c}><div className="grid h-28 place-items-center rounded-2xl text-white" style={{ background: c }}>Band {i + 1}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls><GlassCarouselIndicators /></GlassCarouselControls></GlassCarousel>
        <GlassFloatingActionButton label="Take" className="fixed end-4 bottom-24" actions={[{ label: 'A night shift', icon: <Glyph name="plus" />, onSelect: () => setShifts((l) => [...l, { id: 'n' + l.length, name: 'Night watch', at: '02:00', done: false }]) }, { label: 'A question', icon: <Glyph name="search" />, onSelect: () => setTab('crew') }]} /></GlassTabBarPanel>
      <GlassTabBarPanel value="plan" className="grid grid-cols-[minmax(0,1fr)] gap-4"><GlassEventCalendar events={events} onEventsChange={setEvents} defaultView="day" defaultDate="2027-01-02" now="2027-01-02T15:20" onCreate={(slot) => ({ value: 'e' + events.length, label: 'New shift', ...slot })} className="h-[26rem]" /><GlassTimeline aria-label="The day" items={[{ id: 'a', title: 'Doors', timeLabel: '14:00' }, { id: 'b', title: 'First band', timeLabel: '17:00', active: true }, { id: 'c', title: 'Last bus', timeLabel: '01:00' }]} /></GlassTabBarPanel>
      <GlassTabBarPanel value="crew" className="grid grid-cols-[minmax(0,1fr)] gap-3"><GlassMessageScroller aria-label="Crew" className="h-96 rounded-[20px] bg-neutral-100 dark:bg-[#1c1d20]"><GlassMarker sticky>Today</GlassMarker>{msgs.map((m) => <GlassContextMenu key={m.id}><GlassContextMenuTrigger><GlassMessage from={m.me ? 'me' : 'them'} reactions={m.react ? [{ emoji: m.react, mine: true }] : []}>{m.text}</GlassMessage></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => setMsgs((l) => l.map((x) => (x.id === m.id ? { ...x, react: x.react ? null : '👍' } : x)))}>{m.react ? 'Take it back' : 'Like'}</GlassMenuItem><GlassMenuItem destructive onSelect={() => setMsgs((l) => l.filter((x) => x.id !== m.id))}>Delete</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>)}{typing && <GlassMessage key="typing" streaming />}</GlassMessageScroller><GlassPromptInput placeholder="To the crew" onSend={send} /></GlassTabBarPanel>
      <GlassTabBarPanel value="me" className="grid grid-cols-[minmax(0,1fr)] gap-5"><GlassKnob label="Radio" value={loud} onValueChange={setLoud} /><GlassReactionBar /><GlassCollapsible><GlassCollapsibleTrigger>What to bring</GlassCollapsibleTrigger><GlassCollapsibleContent>A torch, and boots.</GlassCollapsibleContent></GlassCollapsible><GlassButton onClick={() => setAsk(true)}>{answers ? 'Tell us again' : 'Tell us how it was'}</GlassButton><GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>How was it?</GlassDialogTitle><GlassQuestionnaire aria-label="How was it" defaultAnswers={answers ?? undefined} questions={[{ id: 'again', title: 'Again next year?', required: true, options: [{ value: 'y', label: 'Yes' }, { value: 'n', label: 'No' }], other: true }, { id: 'pace', type: 'scale', title: 'How tired are you?' }, { id: 'more', type: 'text', title: 'Anything else?' }]} onComplete={async (x) => { await wait(500); setAnswers(x); setAsk(false); toast.success('Thank you') }} /></GlassDialogContent></GlassDialog><GlassRating aria-label="The food" value={stars} onValueChange={setStars} /></GlassTabBarPanel>
    </GlassTabBar></main>
    <output data-state="" className="hidden">{JSON.stringify({ tab, shifts: shifts.map((s) => s.id + (s.done ? '+' : '')).join(), show, banner, msgs: msgs.length, liked: msgs.filter((m) => m.react).length, events: events.map((e) => e.value + e.start.slice(11)).join(), ask, stars, loud, answers })}</output><GlassToaster /></>
}
