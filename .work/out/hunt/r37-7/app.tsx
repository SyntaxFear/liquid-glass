import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Comment01Icon, Home01Icon, Mail01Icon, Task01Icon } from '@hugeicons/core-free-icons'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

// ── The server ──
const w = (typeof window === 'undefined' ? {} : window) as any
w.got ??= []
const call = async (what: string, body: unknown, ms = 400) => {
  await new Promise((r) => setTimeout(r, ms))
  if ((w.fails?.[what] ?? 0) > 0) { w.fails[what]--; throw new Error('503') }
  w.got.push(`${what} ${JSON.stringify(body)}`)
}
const kept = <T,>(key: string, first: T): T => { try { return JSON.parse(localStorage.getItem('desk-' + key)!) ?? first } catch { return first } }
function useKept<T>(key: string, first: T) {
  const [v, set] = useState<T>(() => kept(key, first))
  useEffect(() => { localStorage.setItem('desk-' + key, JSON.stringify(v)); w.store = { ...w.store, [key]: v } }, [key, v])
  return [v, set] as const
}

// ── Words ──
const WORDS: Record<string, any> = {
  en: { inbox: 'Inbox', calls: 'Calls', devices: 'Devices', report: 'Report', all: 'All', open: 'Open', done: 'Done', search: 'Find a letter', topic: 'Topic', reply: 'Your answer', send: 'Send', close: 'Settle', none: 'Every letter is answered', wide: 'Read' },
  de: { inbox: 'Posteingang', calls: 'Anrufe', devices: 'Geräte', report: 'Auswertung', all: 'Alle', open: 'Offen', done: 'Erledigt', search: 'Brief finden', topic: 'Thema', reply: 'Ihre Antwort', send: 'Senden', close: 'Erledigen', none: 'Alle Briefe sind beantwortet', wide: 'Lesen' },
  ar: { inbox: 'الوارد', calls: 'المكالمات', devices: 'الأجهزة', report: 'التقرير', all: 'الكل', open: 'مفتوح', done: 'منجز', search: 'ابحث عن رسالة', topic: 'الموضوع', reply: 'إجابتك', send: 'إرسال', close: 'إنهاء', none: 'تمت الإجابة على كل الرسائل', wide: 'اقرأ' },
}
const TOPICS: GlassCascaderOption[] = [
  { value: 'stay', label: 'A stay', children: [{ value: 'booking', label: 'Booking', children: [{ value: 'change', label: 'Change of dates' }, { value: 'cancel', label: 'Cancellation' }] }, { value: 'room', label: 'Room', children: [{ value: 'noise', label: 'Noise' }, { value: 'heating', label: 'Heating' }] }] },
  { value: 'device', label: 'A device', children: [{ value: 'scanner', label: 'Scanner', children: [] }, { value: 'printer', label: 'Printer', children: [] }] },
  { value: 'money', label: 'Money', children: [{ value: 'refund', label: 'Refund' }, { value: 'invoice', label: 'Invoice' }] },
]
type Letter = { id: string; from: string; lang: string; title: string; text: string; topic: string[] | null; done?: boolean }
const LETTERS: Letter[] = [
  { id: 't1', from: 'Inès Moreau', lang: 'fr', title: 'Arrivée un jour plus tard', text: 'Bonjour, notre train est annulé. Pouvons-nous arriver le 4 janvier ?', topic: ['stay', 'booking', 'change'] },
  { id: 't2', from: 'Hollis Grant', lang: 'en', title: 'The label printer prints blank labels', text: 'Since Monday every label comes out white. Serial LP-2291.', topic: ['device', 'printer'] },
  { id: 't3', from: 'سلمى حداد', lang: 'ar', title: 'استرداد المبلغ', text: 'لم يصلني المبلغ بعد. رقم الحجز 48213.', topic: ['money', 'refund'] },
  { id: 't4', from: 'Jürgen Weiß', lang: 'de', title: 'Heizung in Zimmer 12 bleibt kalt', text: 'Guten Abend, die Heizung lässt sich nicht einschalten.', topic: ['stay', 'room', 'heating'] },
  { id: 't5', from: 'ნინო კაპანაძე', lang: 'ka', title: 'ინვოისი კომპანიის სახელზე', text: 'გთხოვთ, გამომიგზავნოთ ინვოისი კომპანიის სახელზე.', topic: null },
]
const App = createContext<any>(null)
const useApp = () => useContext(App)
const TEXT = 'text-neutral-900 dark:text-white'

// ── Inbox ──
function Inbox() {
  const { t, letters, setLetters, log, lang } = useApp()
  const [show, setShow] = useKept<string>('show', 'open'), [topic, setTopic] = useKept<string[] | null>('topic', null), [find, setFind] = useState('')
  const [tabs, setTabs] = useKept<string[]>('tabs', []), [tab, setTab] = useKept<string | null>('tab', 'list'), [drafts, setDrafts] = useKept<Record<string, string>>('drafts', {}), [busy, setBusy] = useState<string[]>([])
  const [ask] = useState(() => createConfirm())
  const of = (id: string): Letter => letters.find((l: Letter) => l.id === id)
  const open = (id: string) => { setTabs((all) => (all.includes(id) ? all : [...all, id])); setTab(id) }
  const list = letters.filter((l: Letter) => (show === 'all' || (show === 'done') === !!l.done) && (!topic || topic.every((x, i) => l.topic?.[i] === x)) && (l.title + l.from).toLowerCase().includes(find.toLowerCase()))
  const items: GlassBrowserTab[] = [{ value: 'list', label: t.inbox, icon: <HugeiconsIcon icon={Home01Icon} />, pinned: true }, ...tabs.map((id) => ({ value: id, label: of(id).title, icon: <HugeiconsIcon icon={Mail01Icon} />, unsaved: !!drafts[id], loading: busy.includes(id) }))]
  const send = async (id: string) => {
    setBusy((b) => [...b, id])
    try {
      await call('reply', { id, text: drafts[id] }, 500)
      setDrafts(({ [id]: _, ...rest }) => rest); setLetters((all: Letter[]) => all.map((l) => (l.id === id ? { ...l, done: true } : l)))
      log({ people: [{ name: 'Nino Beridze' }], action: <>answered <a href="#inbox" className="font-medium underline">{of(id).title}</a></>, mine: true })
      toast.success('Answer sent', { description: of(id).from, data: 'Letters' })
    } catch { toast.error('The answer was not sent', { description: 'Your words are still here.', data: 'Letters' }) } finally { setBusy((b) => b.filter((x) => x !== id)) }
  }
  const left = letters.filter((l: Letter) => !l.done).length
  return (
    <>
      <GlassBrowserTabs aria-label="Open letters" items={items} value={tab} onValueChange={setTab} onItemsChange={(next) => setTabs(next.map((x) => x.value).filter((x) => x !== 'list'))}
        onClose={async (item) => { if (!drafts[item.value]) return true; const yes = await ask(); if (yes) setDrafts(({ [item.value]: _, ...rest }) => rest); return yes }}>
        <GlassBrowserTabsPanel value="list" className="mt-5 grid gap-5 lg:grid-cols-[1fr_20rem]">
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex flex-wrap items-end gap-3">
              <GlassTabs aria-label="Which" value={show} onValueChange={setShow} options={['open', 'done', 'all'].map((value) => ({ value, label: t[value] }))} />
              <GlassCascader aria-label={t.topic} placeholder={t.topic} options={TOPICS} value={topic} onValueChange={(v) => setTopic(v)} anyLevel search="Search topics" loadChildren={async ({ value }) => { await call('topics', value, 500); return value === 'printer' ? [{ value: 'blank', label: 'Blank labels' }, { value: 'jam', label: 'Paper jam' }] : [{ value: 'light', label: 'No light' }] }} className="w-60" />
              <GlassInput aria-label={t.search} placeholder={t.search} value={find} onValueChange={setFind} className="w-56" />
            </div>
            {list.length ? (
              <GlassItemGroup aria-label={t.inbox}>
                {list.map((l: Letter) => <GlassItem key={l.id} media={<GlassAvatar name={l.from} size="lg" />} title={<bdi>{l.title}</bdi>} description={l.from} meta={l.lang.toUpperCase()} onClick={() => open(l.id)} />)}
              </GlassItemGroup>
            ) : (
              <GlassPanel className="p-6">
                <GlassConfetti active={left === 0} onEnd={() => w.got.push('confetti end')}>
                  <GlassEmptyState kind={left ? 'search' : 'done'} title={left ? 'Nothing matches' : t.none} actions={<GlassEmptyStateAction onClick={() => { setTopic(null); setShow('all'); setFind('') }}>{t.all}</GlassEmptyStateAction>} />
                </GlassConfetti>
              </GlassPanel>
            )}
          </div>
          <Side />
        </GlassBrowserTabsPanel>
        {tabs.map((id) => (
          <GlassBrowserTabsPanel key={id} value={id} className="mt-5">
            <GlassPanel className="flex max-w-2xl flex-col gap-4 p-5">
              <div lang={of(id).lang} dir="auto"><h2 className="text-xl font-semibold">{of(id).title}</h2><p className="mt-1 text-sm opacity-70">{of(id).from}</p><p className="mt-3">{of(id).text}</p></div>
              <GlassField className="w-full"><GlassFieldLabel>{t.reply}</GlassFieldLabel><GlassTextarea value={drafts[id] ?? ''} onValueChange={(v) => setDrafts((d) => ({ ...d, [id]: v }))} submitShortcut="mod+enter" onSubmit={() => void send(id)} className="w-full" /></GlassField>
              <div className="flex flex-wrap items-center gap-3">
                <GlassCascader aria-label={t.topic} options={TOPICS} value={of(id).topic} onValueChange={async (v) => { const before = of(id).topic; setLetters((all: Letter[]) => all.map((l) => (l.id === id ? { ...l, topic: v } : l))); try { await call('topic', { id, v }) } catch { setLetters((all: Letter[]) => all.map((l) => (l.id === id ? { ...l, topic: before } : l))); toast.error('The topic was not kept', { data: 'Letters' }) } }} loadChildren={async ({ value }) => { await call('topics', value, 500); return value === 'printer' ? [{ value: 'blank', label: 'Blank labels' }, { value: 'jam', label: 'Paper jam' }] : [{ value: 'light', label: 'No light' }] }} placeholder={t.topic} className="w-64" />
                <GlassButton className="ms-auto" disabled={!drafts[id]} onClick={() => send(id)}>{t.send}</GlassButton>
              </div>
            </GlassPanel>
          </GlassBrowserTabsPanel>
        ))}
      </GlassBrowserTabs>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close this letter?</GlassDialogTitle><GlassDialogDescription>Your answer has not been sent.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </>
  )
}
function Side() {
  const { feed, setFeed, lang } = useApp(), [more, setMore] = useState(true)
  return (
    <GlassPanel className="self-start p-4">
      <h2 className="mb-3 font-semibold">Today</h2>
      <GlassActivityFeed aria-label="Activity" size="sm" hold={!feed[0]?.mine} items={feed} locale={lang}
        onLoadMore={more ? async () => { await call('older', feed.length, 500); setFeed((f: any[]) => [...f, { id: 'old1', people: [{ name: 'Jonas Weber' }], action: 'opened the desk', time: Date.now() - 50 * 36e5 }]); setMore(false) } : undefined} />
    </GlassPanel>
  )
}

// ── Calls ──
const Picture = () => <svg aria-hidden viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full"><path fill="#dfe6df" d="M0 0h640v400H0z" /><path fill="#a9c3c9" d="M60 40h170v150H60z" /><path fill="#8d6b4f" d="M470 70h130v12H470zM470 160h130v12H470z" /><path fill="#3d4f7c" d="M176 400c6-96 62-134 144-134s138 38 144 134z" /><ellipse cx="320" cy="176" rx="62" ry="74" fill="#eab28d" /></svg>
const SOUND: Record<string, number[]> = { Flat: [0, 0, 0, 0, 0, 0], Voice: [-6, -3, 1, 4, 3, -2], Night: [-8, -4, 0, 1, -3, -6] }
function Calls() {
  const { log } = useApp()
  const [state, setState] = useState<'rings' | 'over' | { began: number }>('rings'), [muted, mute] = useState(false), [cam, setCam] = useState(false), [cap, setCap] = useState(false), [sheet, setSheet] = useState(false)
  const [sound, setSound] = useKept('sound', SOUND.Voice!), [draft, setDraft] = useState(sound), preset = Object.keys(SOUND).find((n) => SOUND[n]!.join() === draft.join())
  const on = typeof state === 'object'
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
      <div className="relative isolate h-[26rem] overflow-hidden rounded-[28px] bg-neutral-200 dark:bg-neutral-800">
        {on ? <Picture /> : <div className="absolute inset-0 flex flex-col items-center gap-3 pt-16"><GlassAvatar name="Amara Osei" size="2xl" aria-hidden /><p className="text-xl font-semibold">Amara Osei</p></div>}
        {on && cap && <p className="absolute inset-x-0 top-4 text-center text-sm font-medium text-neutral-900">“The scanner at the front desk stays dark.”</p>}
        {on ? (
          <GlassCallControls key="call" startedAt={state.began} className="absolute inset-x-0 bottom-5 px-4">
            <GlassCallControl kind="microphone" autoFocus pressed={muted} onPressedChange={mute} level={muted ? 0 : 0.5} shortcut="mod+d" />
            <GlassCallControl kind="camera" pressed={cam} onPressedChange={setCam} />
            <GlassCallControl kind="captions" pressed={cap} onPressedChange={setCap} />
            <GlassCallAction kind="leave" onAction={async () => { await call('leave', { muted, cam }, 300); setState('over'); log({ people: [{ name: 'Nino Beridze' }], action: 'called Amara Osei', mine: true }) }} onActionError={() => toast.error('Still in the call', { data: 'Calls' })} />
          </GlassCallControls>
        ) : (
          <GlassCallControls key="rings" showLabels size="xl" status={state === 'rings' ? 'Is calling…' : 'Call ended'} className="absolute inset-x-0 bottom-5 px-4">
            {state === 'rings' && <GlassCallAction kind="decline" onAction={() => setState('over')} />}
            <GlassCallAction key={String(state)} autoFocus={state === 'over'} kind="answer" label={state === 'rings' ? 'Answer' : 'Call back'} onAction={async () => { await call('answer', 'Amara', 500); setState({ began: Date.now() }) }} onActionError={() => toast.error('No line', { description: 'Try once more.', data: 'Calls' })} />
          </GlassCallControls>
        )}
      </div>
      <GlassPanel className="flex flex-col gap-3 self-start p-5"><h2 className="font-semibold">Sound of the call</h2><p className="text-sm opacity-70">{Object.keys(SOUND).find((n) => SOUND[n]!.join() === sound.join()) ?? 'Yours'}</p><GlassSoftButton size="lg" onClick={() => (setDraft(sound), setSheet(true))}>Change the sound</GlassSoftButton></GlassPanel>
      <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Sound of the call</GlassSheetTitle><GlassSheetBody>
        <GlassNativeSelect aria-label="Preset" className="mb-4 w-full" value={preset ?? 'Yours'} onChange={(e) => SOUND[e.target.value] && setDraft(SOUND[e.target.value]!)}>{[...Object.keys(SOUND), ...(preset ? [] : ['Yours'])].map((n) => <option key={n}>{n}</option>)}</GlassNativeSelect>
        <GlassEqualizer aria-label="Equalizer" className="w-full" value={draft} onValueChange={setDraft} onValueCommit={(v) => w.got.push('eq ' + v.join())} />
      </GlassSheetBody><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose variant="solid" action={async () => { await call('sound', draft, 400); setSound(draft) }}>Keep</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    </div>
  )
}

// ── Devices ──
const DEVICES: Record<string, any> = { 'LP-2291': { name: 'Label printer', place: 'Hotel Batumi, desk', until: '12 March 2027' }, 'SC-1180': { name: 'Hand scanner', place: 'Harbour shop, till 2', until: '3 May 2028' } }
function useLabel(on: boolean, code: string) {
  const [stream, setStream] = useState<MediaStream>(), began = useRef(0)
  useEffect(() => { if (!on) return
    const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!
    const draw = () => { x.fillStyle = '#3a3d44'; x.fillRect(0, 0, 960, 720); x.fillStyle = '#e9eaee'; x.fillRect(300, 100, 360, 400); x.fillStyle = '#16171a'; x.font = '600 30px monospace'; x.fillText(code, 372, 462); x.fillRect(380, 190, 200, 200) }
    const media = c.captureStream(); draw(); began.current = performance.now(); setStream(media); const timer = setInterval(draw, 100)
    return () => { clearInterval(timer); media.getTracks().forEach((t) => t.stop()); setStream(undefined) } }, [on, code])
  const detector: GlassBarcodeDetector = { detect: async () => (performance.now() - began.current > 1200 ? [{ rawValue: code, format: 'qr_code', boundingBox: { x: 380, y: 190, width: 200, height: 200 } }] : []) }
  return { stream, detector }
}
function Devices() {
  const { log } = useApp(), [on, setOn] = useState(false), [code, setCode] = useKept<string | null>('code', null), [flip, setFlip] = useState(false), { stream, detector } = useLabel(true, w.label ?? 'LP-2291'), d = code && DEVICES[code]
  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      <GlassBarcodeScanner active={on} onActiveChange={setOn} stream={stream} detector={detector} onScan={({ value, typed }) => { w.got.push(`scan ${value} ${!!typed}`); setCode(value.trim().toUpperCase()); setFlip(false) }} />
      <div className="flex flex-col gap-4">
        {d ? <GlassFlipCard key={code} aria-label={d.name} className="h-52 w-full p-5" flipped={flip} onFlippedChange={setFlip} toggleLabel="Warranty"
          front={<div className="flex h-full flex-col justify-between"><h2 className="pe-8 text-xl font-semibold">{d.name}</h2><div><p>{code}</p><p className="text-sm opacity-70">{d.place}</p></div></div>}
          back={<div className="flex h-full flex-col justify-between"><p className="pe-8 text-sm opacity-70">Warranty</p><p className="text-lg font-semibold">Until {d.until}</p><GlassSoftButton size="lg" onClick={() => (w.got.push('repair ' + code), log({ people: [{ name: 'Nino Beridze' }], action: `ordered a repair of ${code}`, mine: true }), toast.success('Repair ordered', { data: 'Devices' }), setFlip(false))}>Order a repair</GlassSoftButton></div>} />
          : <GlassPanel className="p-5"><GlassEmptyState size="sm" kind={code ? 'search' : 'empty'} title={code ? `Nothing here is called ${code}` : 'No device yet'}>Scan its label, or type what stands on it.</GlassEmptyState></GlassPanel>}
        <GlassForm className="flex flex-col gap-4" onSubmit={async (v: any, e: any) => { const way = new FormData(e.target ?? e.currentTarget).getAll('where'); await call('move', { note: v.note, way }, 500) }}>
          <GlassField name="where"><GlassFieldLabel>It stands in</GlassFieldLabel><GlassCascader required className="w-full" placeholder="Choose a place" options={[{ value: 'ge', label: 'Georgia', children: [{ value: 'batumi', label: 'Batumi' }, { value: 'tbilisi', label: 'Tbilisi' }] }, { value: 'pt', label: 'Portugal', children: [{ value: 'porto', label: 'Porto' }] }]} /><GlassFieldError match="valueMissing">Say where it stands.</GlassFieldError></GlassField>
          <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
          <div className="flex items-center gap-4"><GlassFormMessage sent="Kept." className="ps-4" /><GlassFormSubmit className="ms-auto" pendingLabel="Keeping" successLabel="Kept">Keep</GlassFormSubmit></div>
        </GlassForm>
      </div>
    </div>
  )
}

// ── Report ──
const WEEKS: Record<string, any[]> = { this: [{ label: 'Letters', value: 1840 }, { label: 'Read within an hour', value: 1512 }, { label: 'Answered the same day', value: 1106 }, { label: 'Settled', value: 943, tone: 'green' }], last: [{ label: 'Letters', value: 2105 }, { label: 'Read within an hour', value: 1330 }, { label: 'Answered the same day', value: 704, tone: 'orange' }, { label: 'Settled', value: 655 }] }
function Report() {
  const { lang, news, setNews, statistics, ask } = useApp(), [week, setWeek] = useKept('week', 'this'), [at, setAt] = useState<number | null>(null), [bands, setBands] = useState([0.6, 0.3, 0.1])
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1fr_22rem]">
      <GlassPanel className="flex flex-col gap-5 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold">From a letter to an answer</h2><GlassTabs aria-label="Week" size="sm" value={week} onValueChange={(v) => (setWeek(v), setAt(null))} options={[{ value: 'this', label: 'This week' }, { value: 'last', label: 'Last week' }]} /></div>
        {statistics ? <GlassFunnelChart aria-label="From a letter to an answer" data={WEEKS[week]!} xLabel="Step" valueLabel="Letters" locale={lang} active={at} onActiveChange={setAt} /> : <GlassEmptyState size="sm" title="The numbers need your yes" actions={<GlassEmptyStateAction onClick={ask}>Choose</GlassEmptyStateAction>}>They are counted in your browser.</GlassEmptyState>}
        <p id="at" className="text-sm opacity-70">{at === null ? 'Point at a step.' : WEEKS[week]![at].label}</p>
        <GlassField name="share"><GlassFieldLabel>Who answers what</GlassFieldLabel><GlassEqualizer className="h-52 w-full" bands={['Letters', 'Calls', 'Chat']} min={0} max={1} step={0.05} format={{ style: 'percent' }} curve={false} locale={lang} value={bands} onValueChange={setBands} onValueCommit={(v) => void call('share', v, 200)} /></GlassField>
      </GlassPanel>
      <div className="flex flex-col gap-5">
        <GlassNotificationCenter items={news} onItemsChange={setNews} locale={lang} maxVisible={2} className="w-full" />
        <GlassFlipCard aria-label="Phrase of the day" variant="glass" className="h-40 w-full p-5" front={<div className="flex h-full flex-col justify-between"><p className="text-sm opacity-70">Georgian</p><p lang="ka" className="text-2xl font-semibold">გმადლობთ</p></div>} back={<p className="pe-8 text-lg font-semibold">Thank you. Say it at the end of every letter.</p>} />
      </div>
    </div>
  )
}

// ── The app ──
const SPACES = [{ value: 'batumi', name: 'Hotel Batumi', detail: '9 people' }, { value: 'harbour', name: 'Harbour shops', detail: '24 people' }, { value: 'archive', name: 'Archive 2025', detail: 'Only to read', disabled: true }]
const PAGES: Record<string, () => ReactNode> = { inbox: Inbox, calls: Calls, devices: Devices, report: Report }
const COOKIES = [{ id: 'necessary', label: 'Necessary', description: 'That you are signed in.', required: true }, { id: 'statistics', label: 'Statistics', description: 'How many letters you answer.' }]
export function Desk() {
  const [user, setUser] = useKept<string | null>('user', null), [lang, setLang] = useKept('lang', 'en'), [space, setSpace] = useKept('space', 'batumi'), [spaces, setSpaces] = useState(SPACES)
  const [letters, setLetters] = useKept('letters', LETTERS), [at, setAt] = useState(() => location.hash.slice(1) || 'inbox')
  const [feed, setFeed] = useState<any[]>(() => [{ id: 'f1', people: [{ name: 'Kwame Mensah' }], action: 'took the letter of Hollis Grant', time: Date.now() - 12 * 6e4, unread: true }, ...['Priya Raman', 'Yuki Ono', 'Tomás Oliveira', 'Mina Sato'].map((name, i) => ({ id: 'j' + i, people: [{ name }], action: 'joined the desk', time: Date.now() - (60 + i * 20) * 6e4, group: 'join' }))])
  const [news, setNews] = useToastNotifications({ from: ({ data }) => ({ group: (data as string) ?? 'Desk' }) }), { choice, ask } = useCookieConsent()
  const n = useRef(0), log = (e: any) => setFeed((f) => [{ id: `n${++n.current}`, time: Date.now(), ...e }, ...f]), t = WORDS[lang] ?? WORDS.en
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  useEffect(() => { const go = () => setAt(location.hash.slice(1) || 'inbox'); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go) }, [])
  Object.assign(w, { log, toast, setSpaces })
  const Page = PAGES[at] ?? Inbox
  const bar = <><GlassThemeSwitcher compact variant="plain" /><GlassLanguageSwitcher variant="plain" display="code" languages={['en', 'de', 'ar']} value={lang} onValueChange={setLang} align="end" /></>
  return (
    <App.Provider value={{ t, lang, letters, setLetters, feed, setFeed, log, news, setNews, statistics: choice?.statistics, ask }}>
      <div className={`min-h-screen w-full bg-neutral-100 dark:bg-[#111214] ${TEXT}`}>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden"><span className="absolute -top-20 left-[8%] size-72 rounded-full bg-[#ffb340]" /><span className="absolute top-6 right-[12%] size-60 rounded-full bg-[#0a84ff]" /></div>
        {!user ? (
          <main className="relative flex min-h-screen items-center justify-center p-5"><GlassCard className="flex w-full max-w-sm flex-col gap-5 p-6"><div className="flex items-center justify-between gap-2"><h1 className="text-2xl font-semibold">Lantern Desk</h1>{bar}</div>
            <GlassForm onSubmit={async (v: any) => { await call('login', v.email, 400); if (v.password !== 'lantern') return { password: 'That is not the password.' }; setUser(v.email) }}>
              <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError></GlassField>
              <GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassInput type="password" required className="w-full" /><GlassFieldError match="valueMissing">Enter your password.</GlassFieldError></GlassField>
              <div className="flex items-center gap-4"><GlassFormMessage className="ps-4" /><GlassFormSubmit className="ms-auto" pendingLabel="Signing in" successLabel="Welcome">Sign in</GlassFormSubmit></div>
            </GlassForm></GlassCard></main>
        ) : (
          <>
            <GlassNavbar>
              <GlassNavbarBrand href="#inbox">Lantern</GlassNavbarBrand>
              <GlassNavbarLinks menuLabel="Menu">{Object.keys(PAGES).map((p) => <GlassNavbarLink key={p} href={`#${p}`} current={at === p}>{t[p]}</GlassNavbarLink>)}</GlassNavbarLinks>
              <GlassNavbarActions>{bar}<GlassNotificationBell variant="plain" items={news} onItemsChange={setNews} locale={lang} /></GlassNavbarActions>
            </GlassNavbar>
            <main id="main" className="relative mx-auto w-full max-w-5xl px-4 pt-6 pb-24">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <GlassWorkspaceSwitcher workspaces={spaces} value={space} onValueChange={async (v) => { try { await call('space', v, 700); setSpace(v) } catch (e) { toast.error('Could not go over', { description: 'Try it again.', data: 'Desk' }); throw e } }} onAdd={() => setSpaces((s) => [...s, { value: `new${s.length}`, name: `Desk ${s.length + 1}`, detail: 'Just you' }])}><GlassMenuItem onSelect={() => setUser(null)}>Sign out</GlassMenuItem></GlassWorkspaceSwitcher>
                <h1 className="text-2xl font-semibold">{t[at] ?? t.inbox}</h1>
              </div>
              <Page />
              <footer className="mt-10 flex justify-between text-sm"><span className="opacity-70">Lantern Desk, 2026</span><GlassSoftButton variant="bare" onClick={ask}>Cookies</GlassSoftButton></footer>
            </main>
          </>
        )}
        <GlassToaster />
        <GlassCookieConsent categories={COOKIES} policy={<a href="#privacy">Read more</a>} onConsent={(c) => w.got.push('cookies ' + JSON.stringify(c))} align="end" />
      </div>
    </App.Provider>
  )
}

// (Signed in and answered, for the pictures.)
const seed = (at: string, more: object = {}) => () => { useState(() => { if (localStorage.getItem('seeded')) return; const all: any = { seeded: 1, 'desk-user': '"nino@lantern.example"', 'cookie-consent': JSON.stringify({ version: 1, until: Date.now() + 9e9, choice: { necessary: true, statistics: true } }), ...more }; for (const k in all) localStorage.setItem(k, all[k]); location.hash = at }); return <Desk /> }
export const SInbox = seed('inbox'), SCalls = seed('calls'), SDevices = seed('devices', { 'desk-code': '"LP-2291"' }), SReport = seed('report'), SLetter = seed('inbox', { 'desk-tabs': '["t1","t2","t4"]', 'desk-tab': '"t2"', 'desk-drafts': '{"t2":"Please hold the feed button for five seconds."}' }), SAr = seed('inbox', { 'desk-lang': '"ar"' }), SArR = seed('report', { 'desk-lang': '"ar"' })
export const SLast = seed('inbox', { 'desk-letters': JSON.stringify(LETTERS.map((l) => ({ ...l, done: l.id !== 't2' }))), 'desk-tabs': '["t2"]', 'desk-tab': '"t2"' })
