import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v: T) => new Promise<T>((r) => setTimeout(r, ms, v))
const rooms = [
  { value: 'sea', label: 'To the sea', children: [{ value: 'r12', label: 'Room 12' }, { value: 'r14', label: 'Room 14' }] },
  { value: 'yard', label: 'To the yard', children: [{ value: 'r3', label: 'Room 3' }] },
]
const GEO = { rows: ['ქწერტყუიოპ', 'ასდფგჰჯკლ', 'ზხცვბნმ'], shifted: ['ქჭეღთყუიოპ', 'აშდფგჰჟკლ', 'ძხჩვბნმ'] }
const FONTS = [...['Serif One', 'Serif Two'].map((family) => ({ family, category: 'Serif' })), ...['Round One', 'Round Two'].map((family) => ({ family, category: 'Round' }))]
let fails = 0

/** A check-in at a hotel, on a screen on the wall: put away between two guests. */
export function Desk() {
  const [locked, setLocked] = useState(true)
  const [step, setStep] = useState(0)
  const [guest, setGuest] = useState(0)
  const [layout, setLayout] = useState('Latin')
  const [name, setName] = useState('')
  const [font, setFont] = useState<string | null>(null)
  const [ask, setAsk] = useState(false)
  const { choice } = useCookieConsent({ storageKey: 'desk' })
  const next = () => { setStep(0); setGuest((g) => g + 1); setName(''); setFont(null); setLocked(true); setAsk(false) }
  const idle = useRef<any>(0)
  useEffect(() => { w().idle = () => setLocked(true); return () => clearTimeout(idle.current) }, [])
  const board = <GlassVirtualKeyboard size="sm" layout={layout === 'Latin' ? 'qwerty' : GEO} extra={['@', '.com']} labels={{ enter: 'next' }} className="mx-auto w-full" />
  return (
    <div className="relative min-h-[calc(100vh-2rem)] overflow-clip rounded-3xl p-4">
      <GlassToaster />
      <GlassLockScreen inline locked={locked} onLockedChange={(l) => { log('locked', l); setLocked(l) }} labels={{ slide: 'Slide to check in' }}><p className="text-center">Harbour Hotel</p></GlassLockScreen>
      <div key={guest} className="mx-auto flex max-w-6xl flex-col gap-4">
        <div className="flex items-center justify-between gap-3"><h1 className="text-xl font-semibold">{['Who are you?', 'Your room', 'Good night'][step]}</h1><GlassTabs aria-label="Letters" size="sm" value={layout} onValueChange={setLayout} options={[{ value: 'Latin', label: 'Latin' }, { value: 'Georgian', label: 'ქართული' }]} /></div>
        {step === 0 && (
          <GlassForm key="who" className="flex flex-col gap-4 md:grid md:grid-cols-2 md:items-start" onSubmit={async (v: any) => { log('who', v); await later(500, 0); if (fails++ === 0) throw new Error('offline'); setStep(1) }}>
            <div className="grid gap-4 sm:grid-cols-2">
              <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required inputMode="none" value={name} onChange={(e) => setName(e.target.value)} className="w-full" /><GlassFieldError match="valueMissing">Your name, please.</GlassFieldError></GlassField>
              <GlassField name="mail"><GlassFieldLabel>Receipt to</GlassFieldLabel><GlassInput type="email" inputMode="none" className="w-full" /><GlassFieldError match="typeMismatch">Not an address yet.</GlassFieldError></GlassField>
              <GlassField name="from"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required inputMode="none" suggested={['GE', 'TR']} className="w-full" /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
              <GlassField name="zone"><GlassFieldLabel>Wake me by the clock of</GlassFieldLabel><GlassTimeZonePicker inputMode="none" defaultValue="local" className="w-full" /></GlassField>
            </div>
            <GlassFormMessage failed="No line to the desk. Try again." />
            {board}
            <GlassFormSubmit pendingLabel="Looking" successLabel="Found">Go on</GlassFormSubmit>
          </GlassForm>
        )}
        {step === 1 && (
          <GlassForm key="room" className="flex flex-col gap-4 md:grid md:grid-cols-2 md:items-start" onSubmit={async (v: any) => { log('room', v); await later(300, 0); setStep(2) }}>
            <GlassField name="room"><GlassFieldLabel>Room</GlassFieldLabel><GlassCascader required options={rooms} className="w-full" /><GlassFieldError match="valueMissing">Choose a room.</GlassFieldError></GlassField>
            <GlassField name="font"><GlassFieldLabel>Letters on your door</GlassFieldLabel><GlassFontPicker fonts={FONTS} loadFont={async (f) => { log('font', f); await later(200, 0); if (f === 'Serif Two' && !w().ok) throw new Error("no") }} value={font} onValueChange={(f) => { log("chosen", f); setFont(f) }} className="w-full" /></GlassField>
            <p data-testid="door" className="text-center text-3xl" style={{ fontFamily: font ?? undefined }}>{name}</p>
            <GlassField name="note"><GlassFieldLabel>A word for the kitchen</GlassFieldLabel><GlassTextarea inputMode="none" rows={2} className="w-full" /></GlassField>
            {board}
            <div className="flex flex-wrap gap-3"><GlassButton onClick={() => setStep(0)}>Back</GlassButton><GlassFormSubmit>Take it</GlassFormSubmit><GlassHoldButton tone="orange" successLabel="Gone" onConfirm={() => { toast('Come again'); next() }}>Hold to stop</GlassHoldButton></div>
          </GlassForm>
        )}
        {step === 2 && <div className="flex flex-col items-start gap-4"><p>Sleep well, {name}.</p><GlassButton onClick={() => setAsk(true)}>A word to us</GlassButton><GlassButton onClick={next}>Next guest</GlassButton><span data-testid="ck">{choice ? JSON.stringify(choice) : 'no answer'}</span></div>}
      </div>
      <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent className="w-[min(44rem,calc(100%-2rem))]"><GlassDialogTitle>A word to us</GlassDialogTitle><GlassTextarea aria-label="Word" inputMode="none" rows={2} className="w-full" /><GlassVirtualKeyboard size="sm" className="mt-4 w-full" /></GlassDialogContent></GlassDialog>
      {step === 2 && <GlassCookieConsent storageKey="desk" categories={[{ id: 'necessary', label: 'Necessary', required: true }, { id: 'letters', label: 'Letters', description: 'We write once a year.' }]} align="end" />}
    </div>
  )
}
export function Fonts() {
  const [font, setFont] = useState<string | null>(null)
  return <div className="w-80"><GlassField name="font"><GlassFieldLabel>Letters on your door</GlassFieldLabel><GlassFontPicker fonts={FONTS} loadFont={async (f) => { log('font', f); await later(200, 0); if (f === 'Serif Two' && !w().ok) throw new Error('no') }} value={font} onValueChange={(f) => { log('chosen', f); setFont(f) }} className="w-full" /></GlassField><p data-testid="door" style={{ fontFamily: font ?? undefined }}>Nino</p></div>
}
