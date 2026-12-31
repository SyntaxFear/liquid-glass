// A photographer's site: a job's messages with its photos in them (Quick Look from a comment, shared from there), the props seen from all sides in a dialog, a slideshow's music in a popover inside a form, an order in a dialog with tabs.
import { useState } from 'react'
import { GlassCommentThread, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { createDrawerController, GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassForm, GlassFormReset, GlassFormSubmit, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s), wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const pic = (hue: number, t: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="hsl(${hue} 50% 60%)" d="M0 0h900v600H0z"/><text x="40" y="90" font-size="60">${t}</text></svg>`)}`
const SHOTS: GlassQuickLookFile[] = ['Rings', 'Dance', 'Cake', 'Leaving'].map((n, i) => ({ name: `${n}.jpg`, src: pic(i * 80, n), thumbnail: pic(i * 80, n), size: 2e6 + i, type: 'image/svg+xml' }))
const ROUND = Array.from({ length: 16 }, (_, i) => pic(i * 22, String(i)))
export function App() {
  const [share] = useState(() => createDrawerController()), [shot, setShot] = useState(0), [liked, setLiked] = useState<number[]>([1])
  const [talk, setTalk] = useState<GlassComment[]>([{ id: 'm', author: 'Lea', time: Date.now() - 6e5, body: 'Which of these for the wall?', replies: [{ id: 'n', author: 'Jon', time: Date.now() - 3e5, body: 'The dance, big.' }] }])
  const [angle, setAngle] = useState(90), [music, setMusic] = useState<number[]>([0, 0, 0]), [tab, setTab] = useState<'pack' | 'home' | 'day'>('pack'), [pack, setPack] = useState('small'), [home, setHome] = useState<GlassAddress | null>(null), [day, setDay] = useState<string | null>(null), [month, setMonth] = useState<string | null>('2027-02'), [order, setOrder] = useState(false)
  const [news, setNews] = useState<readonly GlassNotification[]>([{ id: 'a', title: 'The prints are dry', href: '#prints', time: Date.now() }, { id: 'b', group: 'Album', title: 'Page 4 is new', time: Date.now(), read: true }, { id: 'c', group: 'Album', title: 'Page 3 is new', time: Date.now() }]), [talking, setTalking] = useState(true)
  return <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 p-4 pb-24 text-neutral-900 dark:text-white"><h1 className="text-2xl font-semibold">Lea and Jon</h1>
    <GlassQuickLook files={SHOTS} index={shot} onIndexChange={(i) => { say('shot ' + i); setShot(i) }} actions={(_, i) => <><GlassLikeButton variant="soft" label="Pick" pressed={liked.includes(i)} count={liked.includes(i) ? 1 : 0} onPressedChange={(on) => setLiked((l) => (on ? [...l, i] : l.filter((x) => x !== i)))} /><GlassSoftButton size="lg" variant="bare" onClick={() => share.open()}>Share</GlassSoftButton></>}>
      <div className="flex flex-wrap gap-2">{SHOTS.map((s, i) => <GlassQuickLookItem key={s.name} index={i} />)}</div><p>Picked: {liked.map((i) => SHOTS[i].name).join(', ') || 'none'}</p></GlassQuickLook>
    <div className="flex flex-wrap gap-3">
      <GlassDialog><GlassDialogTrigger>The arch</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>The arch, from all sides</GlassDialogTitle><GlassViewer360 alt="An arch" images={ROUND} value={angle} onValueChange={setAngle} onValueCommit={(v) => say('360 ' + v)} autoPlay /><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet><GlassSheetTrigger>News</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>News</GlassSheetTitle><GlassSheetBody><GlassNotificationCenter variant="bare" title="Since yesterday" className="w-full" items={news} onItemsChange={(n) => { say('news ' + n.length); setNews(n) }} /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={order} onOpenChange={setOrder}><GlassDialogTrigger>Order an album</GlassDialogTrigger><GlassDialogContent className="w-[40rem]"><GlassDialogTitle>An album</GlassDialogTitle><GlassTabs aria-label="Step" value={tab} onValueChange={setTab} options={[{ value: 'pack', label: 'Size' }, { value: 'home', label: 'Address' }, { value: 'day', label: 'Pick up' }]} /><div className="mt-4 max-h-[26rem] overflow-y-auto p-1">
        {tab === 'pack' && <GlassPricingTable plans={[{ value: 'small', title: 'Small', price: 40 }, { value: 'large', title: 'Large', price: 90, highlighted: true }]} currency="EUR" currentPlan={pack} labels={{ current: 'Chosen' }} onChoose={(v) => { say('pack ' + v); setPack(v) }} />}
        {tab === 'home' && <><GlassAddressInput aria-label="Address" value={home ?? { country: 'IT' }} onValueChange={setHome} /><GlassMonthPicker aria-label="Needed in" value={month} onValueChange={setMonth} className="mt-4 w-full" /></>}
        {tab === 'day' && <GlassBookingSlots variant="plain" aria-label="Pick up" slots={['2027-02-03T10:00', '2027-02-03T16:00', '2027-02-09T10:00']} today="2027-02-01" value={day} onValueChange={setDay} className="w-full" />}</div>
        <GlassDialogFooter><GlassDialogClose>Later</GlassDialogClose><GlassSoftButton size="xl" variant="solid" onClick={() => { if (!home?.city) { setTab('home'); toast.error('Where to?'); return } if (!day) { setTab('day'); return } say(JSON.stringify({ pack, home, day, month })); setOrder(false); toast.success('Ordered') }}>Order</GlassSoftButton></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
    <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(300) }} className="flex-row! flex-wrap items-center"><GlassPopover><GlassPopoverTrigger>Music {music.join(' ')}</GlassPopoverTrigger><GlassPopoverContent><GlassEqualizer aria-label="Music" className="w-60" bands={['Low', 'Mid', 'High']} value={music} onValueChange={setMusic} onValueCommit={(v) => say('music ' + v)} /></GlassPopoverContent></GlassPopover><GlassEqualizer aria-label="Voice" name="voice" bands={['Low', 'High']} defaultValue={[2, -2]} className="w-52" /><GlassFormReset /><GlassFormSubmit>Keep</GlassFormSubmit><GlassFormMessage sent="Kept." /></GlassForm>
    <GlassPanel className="p-5"><GlassCommentThread aria-label="Notes" comments={talk} menu={(c) => <></>} onSend={async (b, to) => { await wait(200); setTalk((t) => to ? t.map((x) => ({ ...x, replies: [...(x.replies ?? []), { id: b, author: 'You', body: b, mine: true }] })) : [...t, { id: b, author: 'You', body: b, mine: true }]) }} /></GlassPanel>
    <div className="rounded-3xl bg-[#46607a] py-6">{talking ? <GlassCallControls size="md" startedAt={Date.now() - 61000}><GlassCallControl kind="microphone" /><GlassCallControl kind="camera" /><GlassCallControl kind="screen" /><GlassCallAction kind="leave" onAction={() => setTalking(false)} /></GlassCallControls> : <p className="text-center text-white">Over</p>}</div>
    <GlassShareSheet controller={share}><GlassShareSheetContent title={SHOTS[shot].name} image={SHOTS[shot].src as string} url={`/shots/${shot}`}><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Mum" shape="circle" onSelect={() => say('mum ' + shot)} /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet><GlassToaster />
  </div>
}
