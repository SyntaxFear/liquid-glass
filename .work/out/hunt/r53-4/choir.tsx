// A choir: a piece to practise (its words with a reading line, a recording's sound), the rehearsal from home (a call), what a membership costs, the score sent to one's door.
import { useEffect, useRef, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const VOICES: Record<string, number[]> = { all: [0, 0, 0, 0], alto: [-6, 6, -3, -9], bass: [9, 0, -6, -12] }
const PIECES = [{ id: 'river', name: 'Down the river', verses: 9 }, { id: 'snow', name: 'Snow song', verses: 3 }]
const PLANS = [{ value: 'guest', title: 'Guest', price: { month: 0, year: 0 }, features: ['Two rehearsals'] }, { value: 'singer', title: 'Singer', price: { month: 14, year: 140 }, originalPrice: { month: null, year: 168 }, highlighted: true, features: ['Every rehearsal', 'Scores by post'] }, { value: 'family', title: 'Family', price: { month: 24.5, year: 245 }, features: ['Four singers', { label: 'Solo lessons', included: false }] }]
const STREETS = [['12 Marsh Lane', 'Leeds', 'LS1 4AB'], ['4 Market Row', 'York', 'YO1 7HX']]
const find = async (q: string, signal: AbortSignal): Promise<GlassAddressOption[]> => { await wait(350); signal.throwIfAborted(); return STREETS.filter((s) => s.join(' ').toLowerCase().includes(q.toLowerCase())).map(([line1, city, postalCode]) => ({ value: line1, label: line1, description: `${city} ${postalCode}`, address: { country: 'GB', line1, city, postalCode } })) }
const ask = createConfirm()
export function App() {
  const [tab, setTab] = useState<'sing' | 'call' | 'member' | 'post'>('sing')
  const [piece, setPiece] = useState('river')
  const [gains, setGains] = useState(VOICES.all)
  const [known, setKnown] = useState<string[]>([])
  const [call, setCall] = useState<'off' | 'rings' | { at: number }>('off'), [muted, setMuted] = useState(true), [level, setLevel] = useState(0), [hand, setHand] = useState(false)
  const [plan, setPlan] = useState('guest'), [period, setPeriod] = useState('month'), [from, setFrom] = useState<string | null>('2027-01')
  const [paid, setPaid] = useState<{ plan: string; period: string }>({ plan: 'guest', period: 'month' })
  const [address, setAddress] = useState<GlassAddress | null>(null), [form, setForm] = useState(false)
  const [news, setNews] = useToastNotifications({ from: () => ({ group: 'Choir' }) })
  const tries = useRef(0), pay = useRef(0), words = useRef<HTMLElement>(null)
  const inCall = typeof call === 'object'
  useEffect(() => { if (!inCall || muted) return setLevel(0); const t = setInterval(() => setLevel(Math.random()), 200); return () => clearInterval(t) }, [inCall, muted])
  useEffect(() => { const t = setTimeout(() => setCall((c) => (c === 'off' ? 'rings' : c)), 3000); return () => clearTimeout(t) }, [])
  const p = PIECES.find((x) => x.id === piece)!, voice = Object.keys(VOICES).find((k) => VOICES[k].join() === gains.join()) ?? 'own'
  return (
    <div className="min-h-dvh text-neutral-900 dark:text-white">
      {tab === 'sing' && <GlassScrollProgress from={words} className="fixed" />}
      <div className="mx-auto max-w-4xl px-4 pt-5 pb-32">
        <header className="mb-5 flex items-center gap-3"><h1 className="flex-1 text-xl font-semibold">Tuesday Choir</h1>{inCall && tab !== 'call' && <GlassSoftButton onClick={() => setTab('call')}>In the rehearsal</GlassSoftButton>}<GlassNotificationBell items={news} onItemsChange={setNews} /></header>
        <GlassTabBar aria-label="Parts" value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 z-10 -translate-x-1/2" items={[{ value: 'sing', label: 'Sing', icon: <Glyph name="play" /> }, { value: 'call', label: 'Rehearse', icon: <Glyph name="info" /> }, { value: 'member', label: 'Member', icon: <Glyph name="success" /> }, { value: 'post', label: 'Post', icon: <Glyph name="file" /> }] as any}>
          <GlassTabBarPanel value="sing"><div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_20rem]">
            <div><div className="mb-4 flex flex-wrap items-end gap-3"><GlassSelect label="Piece" value={piece} onValueChange={(v) => { setPiece(v); scrollTo(0, 0) }} options={PIECES.map((x) => ({ value: x.id, label: x.name }))} /><GlassLikeButton key={piece} tone="green" label="I know it" showLabel pressed={known.includes(piece)} onPressedChange={(on) => setKnown((k) => (on ? [...k, piece] : k.filter((x) => x !== piece)))} /></div>
              <article ref={words} className="space-y-5 text-[17px] leading-7">{Array.from({ length: p.verses }, (_, i) => <p key={i}>{i + 1}. {p.name}, down where the boats lie still, and the lamp on the pier burns low. We carry the evening over the hill, and we sing it as we go.<br />Hold the last note, altos, until the basses have found theirs, and then let it fall like a coat from a chair.</p>)}</article></div>
            <GlassPanel className="h-fit p-5"><h2 className="mb-3 font-semibold">The recording</h2><GlassSelect label="Hear" value={voice} onValueChange={(v) => VOICES[v] && setGains(VOICES[v])} options={[{ value: 'all', label: 'Everybody' }, { value: 'alto', label: 'The altos' }, { value: 'bass', label: 'The basses' }, ...(voice === 'own' ? [{ value: 'own', label: 'As you set it' }] : [])]} />
              <GlassEqualizer aria-label="Voices" className="mt-4 w-full" bands={['Bass', 'Tenor', 'Alto', 'Soprano']} value={gains} onValueChange={setGains} onValueCommit={(v) => say('eq ' + v)} /></GlassPanel>
          </div></GlassTabBarPanel>
          <GlassTabBarPanel value="call"><div className="relative grid h-[30rem] place-items-center overflow-hidden rounded-3xl bg-[#35506b]"><div className="grid grid-cols-2 gap-3">{['#e2a57f', '#a9c3c9', '#c8402f', '#f4d9a0'].map((c) => <span key={c} className="h-28 w-32 rounded-2xl" style={{ background: c }} />)}</div>
            {inCall ? <GlassCallControls key="in" startedAt={call.at} className="absolute inset-x-0 bottom-5 px-4"><GlassCallControl kind="microphone" autoFocus pressed={muted} onPressedChange={setMuted} level={level} shortcut="mod+d" /><GlassCallControl kind="hand" pressed={hand} onPressedChange={(on) => { setHand(on); if (on) toast('Your hand is up') }} /><GlassCallControl kind="captions" /><GlassCallAction kind="leave" onAction={async () => { if (await ask()) { setCall('off'); setHand(false); setMuted(true); toast('You left the rehearsal', { action: { label: 'Back in', onAction: () => setCall({ at: call.at }) } }) } }} /></GlassCallControls>
              : <GlassCallControls key="out" showLabels size="lg" status={call === 'rings' ? 'The rehearsal has begun' : 'Nobody is there'} className="absolute inset-x-0 bottom-5 px-4">{call === 'rings' && <GlassCallAction kind="decline" label="Not today" onAction={() => setCall('off')} />}<GlassCallAction kind="answer" label="Join" onAction={async () => { await wait(700); if (++tries.current === 1) throw new Error('no line'); setCall({ at: Date.now() }) }} onActionError={() => toast.error('No line. Try once more.')} /></GlassCallControls>}</div></GlassTabBarPanel>
          <GlassTabBarPanel value="member"><div className="mb-6 flex flex-wrap items-end gap-4"><GlassField name="from"><GlassFieldLabel>Member from</GlassFieldLabel><GlassMonthPicker min="2027-01" max="2028-06" value={from} onValueChange={(v) => { say('from ' + v); setFrom(v) }} /></GlassField><p className="pb-2 text-sm">{from ? `The first bill comes in ${new Date(from + '-02').toLocaleString('en', { month: 'long', year: 'numeric' })}` : 'Choose a month first.'}</p></div>
            <GlassPricingTable plans={PLANS} currency="GBP" periods={[{ value: 'month', label: 'By the month', unit: 'a month' }, { value: 'year', label: 'By the year', unit: 'a year' }]} period={period} onPeriodChange={setPeriod} currentPlan={paid.plan} currentPeriod={paid.period} onChoose={async (pl, pe) => { say(`choose ${pl} ${pe}`); if (!from) { toast.error('From when?'); throw new DOMException('', 'AbortError') } await wait(600); if (++pay.current === 1) throw new Error('card'); setPlan(pl); setPaid({ plan: pl, period: pe! }); toast.success(`You are a ${pl}`) }} compare={[{ label: 'Rehearsals', values: { guest: 2, singer: 'All', family: 'All' } }, { label: 'Scores by post', values: { guest: false, singer: true, family: true } }]} /></GlassTabBarPanel>
          <GlassTabBarPanel value="post"><GlassPanel className="p-5">{plan === 'guest' ? <p>Scores come by post for singers. <GlassSoftButton size="sm" onClick={() => setTab('member')}>See the plans</GlassSoftButton></p> : <><p>{address ? `Your scores go to ${address.line1}, ${address.city} ${address.postalCode}` : 'We do not know where you live yet.'}</p><GlassButton className="mt-4" onClick={() => setForm(true)}>{address ? 'Change it' : 'Give an address'}</GlassButton></>}<Switch label="Large print" onChange={(v: boolean) => say('large ' + v)} /></GlassPanel></GlassTabBarPanel>
        </GlassTabBar>
      </div>
      <GlassSheet open={form} onOpenChange={setForm}><GlassSheetContent><GlassSheetTitle>Where to</GlassSheetTitle><GlassSheetBody><GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(500); if (/^LS/.test(v['to.postalCode'])) return { 'to.postalCode': 'We do not deliver to Leeds yet.' }; setAddress({ country: v['to.country'], line1: v['to.line1'], line2: v['to.line2'] ?? '', city: v['to.city'], region: v['to.region'] ?? '', postalCode: v['to.postalCode'] }); setForm(false); toast.success('Kept') }}>
        <GlassAddressInput aria-label="Where to" name="to" required loadOptions={find} suggested={['GB', 'IE']} defaultValue={address ?? { country: 'GB' }} />
        <GlassField name="since"><GlassFieldLabel>From the scores of</GlassFieldLabel><GlassMonthPicker required min={from ?? undefined} className="w-full" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
        <GlassFormMessage /><div className="flex gap-2"><GlassFormReset /><GlassFormSubmit>Keep it</GlassFormSubmit></div></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Leave the rehearsal?</GlassDialogTitle><GlassDialogDescription>They are still singing.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Go</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
