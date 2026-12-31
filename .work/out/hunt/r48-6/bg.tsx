import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassEmojiPanel } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassMenu, GlassMenuContent, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassStepper, GlassStepperPrevious, GlassStepperNext } from '@/components/liquid-glass/glass-stepper'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const Dot = () => <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" /></svg>
const Sq = () => <svg viewBox="0 0 16 16" fill="currentColor"><path d="M2 2h12v12H2z" /></svg>
const ICONS = [...['sun', 'moon', 'cloud-rain', 'snow'].map((name) => ({ name, icon: <Dot />, group: 'Weather' })), ...['house', 'car', 'boat', 'train', 'bed', 'key'].map((name) => ({ name, icon: <Sq />, group: 'Things' }))]

/** Folders in a tree; one edits a folder's sign in a dialog with a form: an icon or an emoji by a tab, a colour, reset, cancel. */
export function Folders() {
  const [f, setF] = useState<any[]>([{ value: 'a', label: 'Alps', sign: 'sun', color: '#ff2d55' }, { value: 'b', label: 'Bay', sign: 'boat', color: '#0088ff' }]); const [on, setOn] = useState<any>('a'); const [open, setOpen] = useState(false); const [tab, setTab] = useState<any>('icon'); const one = f.find((x) => x.value === on)
  const iconOf = (s: string) => ICONS.find((i) => i.name === s)?.icon ?? <span>{s}</span>
  return <main className="flex w-full max-w-md flex-col gap-4">
    <GlassTreeView aria-label="Folders" items={f.map((x) => ({ value: x.value, label: x.label, icon: iconOf(x.sign) }))} value={on} onValueChange={(v: any) => setOn(v)} />
    <GlassButton onClick={() => setOpen(true)}>Edit folder</GlassButton>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>{one.label}</GlassDialogTitle>
      <form key={on} className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget)); log('save', d); setF((s) => s.map((x) => (x.value === on ? { ...x, sign: d.sign || x.sign, color: d.color } : x))); setOpen(false) }}>
        <div className="flex gap-3"><GlassIconPicker aria-label="Icon" name="sign" icons={ICONS} defaultValue={one.sign} onValueChange={(v) => log('icon', v)} /><GlassColorPicker aria-label="Colour" name="color" defaultValue={one.color} /></div>
        <GlassTabs aria-label="Kind" options={[{ value: 'icon', label: 'Icons' }, { value: 'emoji', label: 'Emoji' }]} value={tab} onValueChange={setTab} />
        {tab === 'icon' ? <GlassIconPanel icons={ICONS} className="h-64 w-full" aria-label="Second icon" name="second" onValueChange={(v) => log('panel', v)} /> : <GlassEmojiPanel className="h-64 w-full" onEmojiSelect={(e) => log('emoji', e)} />}
        <GlassDialogFooter><GlassSoftButton type="reset">Reset</GlassSoftButton><GlassDialogClose>Cancel</GlassDialogClose><GlassSoftButton type="submit" variant="solid">Save</GlassSoftButton></GlassDialogFooter>
      </form></GlassDialogContent></GlassDialog>
  </main>
}

const cats = [{ id: 'necessary', label: 'Necessary', description: 'Signed in.', required: true }, { id: 'stats', label: 'Statistics', description: 'Pages read.' }]
/** The end of a page: only one group open at a time, a letter one asks for, the theme, a currency whose list opens upwards, and the cookies asked again out of it. */
export function End() {
  const [toast] = useState(() => createToaster()); const { ask } = useCookieConsent({ storageKey: 'r48' }); const [group, setGroup] = useState<string | null>(null); const [cur, setCur] = useState<string | null>('EUR'); const tries = useRef(0)
  return <div className="flex min-h-dvh flex-col"><main className="h-[50rem]">Page</main>
    <GlassFooter className="mt-auto"><GlassFooterBrand href="#top" description="Slow travel."><Dot /> Wayfare</GlassFooterBrand>
      <GlassFooterLinks>{['Trips', 'Company', 'Help'].map((t) => <GlassFooterGroup key={t} title={t} open={group === t} onOpenChange={(o) => { log('group', t, o); setGroup(o ? t : null) }}><GlassFooterLink href={'#' + t}>{t} one</GlassFooterLink><GlassFooterLink href={'#' + t + 2}>{t} two</GlassFooterLink></GlassFooterGroup>)}
        <GlassFooterGroup title="Letter" defaultOpen><form className="flex gap-2" onSubmit={async (e) => { e.preventDefault(); const el = e.currentTarget; log('letter', new FormData(el).get('mail')); await wait(200); if (tries.current++ === 0) return void toast.error?.('Try again'); el.reset(); toast('Look for our letter') }}><GlassInput name="mail" type="email" required aria-label="Email" /><GlassSoftButton type="submit" size="lg">Join</GlassSoftButton></form></GlassFooterGroup>
      </GlassFooterLinks>
      <GlassFooterEnd>© 2026<GlassFooterLink asChild><button type="button" onClick={ask}>Cookies</button></GlassFooterLink><GlassFooterLink href="#terms">Terms</GlassFooterLink>
        <GlassFooterActions><GlassThemeSwitcher storageKey={null} /><GlassSelect label="Currency" value={cur} onValueChange={(v) => { log('cur', v); setCur(v) }} options={['EUR', 'GEL', 'JPY', 'USD', 'GBP'].map((v) => ({ value: v, label: v }))} /></GlassFooterActions></GlassFooterEnd></GlassFooter>
    <GlassCookieConsent storageKey="r48" categories={cats} onConsent={(c) => log('consent', c)} /><GlassToaster toaster={toast} /></div>
}

/** A call: a device from a menu, a reaction from a popover, leaving asks and fails once, and another call comes in while this one runs. */
export function Call() {
  const [at, setAt] = useState<number | null>(null); const [muted, setMuted] = useState(false); const [mic, setMic] = useState('desk'); const [ask, setAsk] = useState(false); const [rings, setRings] = useState(true); const tries = useRef(0); const [status, setStatus] = useState<string | undefined>()
  return <div className="relative h-[34rem] w-full max-w-3xl overflow-clip rounded-[28px] bg-[#3d6b8d]">
    {rings && <GlassCallControls className="absolute inset-x-0 top-6" status="Mina is calling" aria-label="Incoming" showLabels><GlassCallAction kind="decline" onAction={() => { log('decline'); setRings(false) }} /><GlassCallAction kind="answer" onAction={async () => { log('answer'); await wait(400); if (tries.current++ === 0) throw new Error('x'); setRings(false); setMuted(false); setAt(Date.now()) }} onActionError={() => log('failed')} /></GlassCallControls>}
    {at ? <GlassCallControls startedAt={at} status={status} className="absolute inset-x-0 bottom-5 px-4">
      <GlassCallControl kind="microphone" shortcut="mod+d" pressed={muted} onPressedChange={(p) => { log('mute', p); setMuted(p) }} /><GlassCallControl kind="camera" /><GlassCallControl kind="hand" />
      <GlassMenu><GlassMenuTrigger asChild><GlassButton size="lg" aria-label="Devices" icon={<Dot />} /></GlassMenuTrigger><GlassMenuContent><GlassMenuRadioGroup value={mic} onValueChange={(v: any) => { log('mic', v); setMic(v) }}><GlassMenuRadioItem value="desk">Desk</GlassMenuRadioItem><GlassMenuRadioItem value="ear">Earphones</GlassMenuRadioItem></GlassMenuRadioGroup></GlassMenuContent></GlassMenu>
      <GlassPopover><GlassPopoverTrigger size="lg" aria-label="React"><Dot /></GlassPopoverTrigger><GlassPopoverContent aria-label="Reactions" className="w-auto"><GlassReactionBar more={false} onValueChange={(v) => log('react', v)} /></GlassPopoverContent></GlassPopover>
      <GlassCallAction kind="leave" onAction={() => setAsk(true)} /></GlassCallControls> : <GlassButton className="absolute bottom-4 left-4" onClick={() => setRings(true)}>Ring</GlassButton>}
    <GlassButton className="absolute top-4 right-4" onClick={() => setStatus((s) => (s ? undefined : 'On hold'))}>Hold</GlassButton>
    <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Leave the call?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { log('left'); setAt(null) }}>Leave now</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}

/** A quiz in a dialog whose end throws paper, played a second time; and a goal reached by a slide, taken back and reached again. */
export function Party() {
  const [won, setWon] = useState(false); const [open, setOpen] = useState(false); const [n, setN] = useState(0); const [sum, setSum] = useState(80)
  return <main className="flex w-full max-w-md flex-col gap-5">
    <GlassButton onClick={() => { setWon(false); setN(n + 1); setOpen(true) }}>Play</GlassButton>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Quiz</GlassDialogTitle><GlassConfetti active={won} count={30} onEnd={() => log('end quiz')}><GlassQuestionnaire key={n} aria-label="Quiz" summary={false} questions={[{ id: 'q', title: 'Largest lake?', required: true, options: [{ value: 'a', label: 'Baikal' }, { value: 'b', label: 'Garda' }] } as any]} onComplete={async (a) => { log('done', a); await wait(200); setWon(true) }} /></GlassConfetti></GlassDialogContent></GlassDialog>
    <GlassConfetti active={sum >= 100} count={40} onEnd={() => log('end goal')}><GlassProgressCircle value={sum} label="Bicycle" /></GlassConfetti>
    <GlassSlideToConfirm resetAfter={600} onConfirm={() => { log('saved'); setSum((s) => Math.min(100, s + 20)) }}>Slide to save 20</GlassSlideToConfirm>
    <GlassButton onClick={() => setSum(60)}>Take out 40</GlassButton>
  </main>
}

const day = (d: number, ts: string[]) => ts.map((t) => `2026-10-${String(d).padStart(2, '0')}T${t}`)
/** A visit booked in steps: the time, whose clock it is, a hold to confirm; the server says it is taken, one goes back, takes another, turns to another month that is fetched. */
export function Visit() {
  const [slots, setSlots] = useState([...day(16, ['09:00', '09:30', '14:00']), ...day(20, ['10:00', '18:00'])]); const [v, setV] = useState<string | null>(null); const [step, setStep] = useState('Time'); const [zone, setZone] = useState<string | null>('Asia/Tbilisi'); const [load, setLoad] = useState(false); const tries = useRef(0); const [said, setSaid] = useState('')
  return <main className="w-full max-w-2xl"><GlassStepper aria-label="Booking" steps={['Time', 'Confirm'].map((x) => ({ value: x, label: x }))} value={step} onValueChange={setStep}>
    {step === 'Time' ? <form onSubmit={(e) => { e.preventDefault(); log('form', new FormData(e.currentTarget).get('slot')) }}><GlassBookingSlots aria-label="Visit" name="slot" required today="2026-10-10" slots={slots} value={v} onValueChange={(x) => { log('slot', x); setV(x) }} loading={load} onMonthChange={async (m) => { log('month', m); if (m !== '2026-11' || slots.some((s) => s.startsWith('2026-11'))) return; setLoad(true); await wait(500); setSlots((s) => [...s, '2026-11-03T08:00', '2026-11-04T11:00']); setLoad(false) }}><GlassTimeZonePicker aria-label="Clock" value={zone} onValueChange={(z: any) => { log('zone', z); setZone(z) }} /></GlassBookingSlots>
      <GlassButton onClick={() => { const f = '2026-10-20T10:00'; setV(f) }}>Next free</GlassButton><GlassButton type="submit">Check</GlassButton></form>
      : <div className="flex flex-col gap-3"><output data-v="">{v}</output><GlassHoldButton errorLabel="It is taken" duration={300} onConfirm={async () => { log('book', v); await wait(200); if (tries.current++ === 0) { setSlots((s) => s.filter((x) => x !== v)); setSaid('Taken'); throw new Error('taken') } setSaid('Booked ' + v) }}>Hold to book</GlassHoldButton></div>}
    <p>{said}</p><div className="mt-4 flex gap-3"><GlassStepperPrevious /><GlassStepperNext /></div></GlassStepper></main>
}
