'use client'
// A driving school: what it offers, the way in, and a pupil's own page with a picture and a first tour.
import { useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassImageCropper, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const toast = createToaster()
const face = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 120 90"><path fill="#a9d6e5" d="M0 0h120v90H0z"/><circle cx="60" cy="38" r="16" fill="#c98f6b"/><path fill="#2f6f8f" d="M30 90q30-50 60 0z"/></svg>')}`
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d={d} /></svg>
const FAQ = [['a', 'How many lessons do I need?', 'Most take between twenty and thirty.'], ['b', 'Can I bring my own car?', 'For the last five lessons, yes.'], ['c', 'What if I fail?', 'Then we go again, at half the price.']]
const topics = ['Parking', 'Night', 'Motorway', 'Rain']
export function App() {
  const [me, setMe] = useState<null | { email: string; gear: string }>(null); const [join, setJoin] = useState(false); const [step, setStep] = useState<'form' | 'code'>('form'); const [draft, setDraft] = useState<any>(null); const [wrong, setWrong] = useState(false); const [code, setCode] = useState(''); const [round, setRound] = useState(0); const [gear, setGear] = useState('manual')
  const [want, setWant] = useState<string[]>([]); const [tab, setTab] = useState('home'); const [tour, setTour] = useState(false); const [pic, setPic] = useState<File[]>([]); const [src, setSrc] = useState<any>(face); const [crop, setCrop] = useState(false); const cropper = useRef<GlassImageCropperHandle>(null); const [mail, setMail] = useState(true); const [done, setDone] = useState<string[]>([]); const sent = useRef<string[]>([])
  const bar = <GlassNavbar className="sticky top-2 z-30"><GlassNavbarBrand href="#top">Third Gear</GlassNavbarBrand><GlassNavbarActions>{me ? <GlassButton size="sm" onClick={() => { setMe(null); setTab('home') }}>Leave</GlassButton> : <GlassButton size="sm" onClick={() => setJoin(true)}>Join</GlassButton>}</GlassNavbarActions></GlassNavbar>
  return <div className="min-h-dvh bg-white pt-2 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">{bar}
    {!me ? <main className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-12"><h1 className="text-5xl font-semibold">Drive by spring.</h1>
      <GlassMarquee aria-label="What pupils say">{['Passed at once', 'Calm as a lake', 'The parking finally works', 'Never shouted'].map((t) => <GlassPanel key={t} className="me-4 w-56 p-4">{t}</GlassPanel>)}</GlassMarquee>
      <section><h2 className="mb-3 text-xl font-semibold">What is hard for you?</h2><GlassChipGroup aria-label="Topics">{topics.map((t) => <GlassChip key={t} pressed={want.includes(t)} onPressedChange={(on) => setWant((l) => (on ? [...l, t] : l.filter((x) => x !== t)))}>{t}</GlassChip>)}</GlassChipGroup><p className="mt-3">{want.length ? `We begin with ${want.join(', ')}.` : 'Nothing yet.'}</p></section>
      <GlassAccordion variant="tiles">{FAQ.map(([v, q, a]) => <GlassAccordionItem key={v} value={v}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{a}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion><GlassButton size="lg" material="tinted" className="justify-self-start bg-[#0088ff] text-white" onClick={() => setJoin(true)}>Begin</GlassButton></main>
      : <main className="mx-auto max-w-3xl px-4 pt-6 pb-40"><GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} items={[{ value: 'home', label: 'Lessons', icon: <I d="M4 12h16" /> }, { value: 'me', label: 'You', icon: <I d="M12 4v16" />, badge: pic.length ? undefined : 1 } as any]}>
        <GlassTabBarPanel value="home"><div className="grid grid-cols-[minmax(0,1fr)] gap-5"><div id="ring" className="w-fit"><GlassProgressCircle size="lg" value={done.length * 25} label="Lessons done">{done.length} of 4</GlassProgressCircle></div><GlassPanel id="list" className="grid gap-4 p-5">{topics.map((t) => <Checkbox key={t} label={t} checked={done.includes(t)} onChange={(on) => setDone((l) => (on ? [...l, t] : l.filter((x) => x !== t)))} />)}</GlassPanel>{done.length === 4 && <GlassAlert tone="green" title="Ready for the test">Ring us for a day.</GlassAlert>}<GlassButton id="again" className="justify-self-start" onClick={() => setTour(true)}>Show me around</GlassButton></div></GlassTabBarPanel>
        <GlassTabBarPanel value="me"><div className="grid grid-cols-[minmax(0,1fr)] gap-5"><p>{me.email}, {me.gear}</p><GlassFileUpload variant="avatar" size="lg" src={face} value={pic} onValueChange={([f]: any) => { if (f) { setSrc(f); setCrop(true) } else setPic([]) }}>Your picture</GlassFileUpload><GlassButton className="justify-self-start" onClick={() => { setSrc(face); setCrop(true) }}>Crop</GlassButton><Switch label="Write to me" checked={mail} onChange={(on) => { setMail(on); toast(on ? 'We write' : 'We are silent', { action: { label: 'Undo', onAction: () => setMail(!on) } }) }} /></div></GlassTabBarPanel></GlassTabBar></main>}
    <GlassDialog open={join} onOpenChange={(o) => { setJoin(o); if (!o) { setStep('form'); setWrong(false); setCode('') } }}><GlassDialogContent><GlassDialogTitle>{step === 'form' ? 'Join' : 'Your code'}</GlassDialogTitle>
      {step === 'form' ? <GlassForm key={round} onSubmit={async (v: any) => { await new Promise((r) => setTimeout(r, 500)); if (v.email === 'ana@example.com' && !sent.current.includes('x')) { sent.current.push('x'); return { email: 'That address has an account.' } } setDraft(v); setStep('code') }}><div className="grid gap-4">
        <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required defaultValue={draft?.email} className="w-full" /><GlassFieldError match="valueMissing">Enter your email.</GlassFieldError></GlassField>
        <GlassField name="phone"><GlassFieldLabel>Plate of your car</GlassFieldLabel><GlassInputGroup><GlassInputGroupText>GE</GlassInputGroupText><GlassInputGroupInput defaultValue={draft?.phone} /></GlassInputGroup><GlassFieldHint>If you have one.</GlassFieldHint></GlassField>
        <GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput strength required className="w-full" /><GlassFieldError match="valueMissing">Choose a password.</GlassFieldError></GlassField>
        <GlassField name="town"><GlassFieldLabel>Town</GlassFieldLabel><GlassNativeSelect placeholder="Choose" required options={[{ value: 'b', label: 'Batumi' }, { value: 't', label: 'Tbilisi' }]} defaultValue={draft?.town} className="w-full" /><GlassFieldError match="valueMissing">Choose a town.</GlassFieldError></GlassField>
        <RadioGroup label="Gears" name="gear" value={gear} onChange={setGear} options={[{ value: 'manual', label: 'By hand' }, { value: 'auto', label: 'By itself' }]} />
        <Checkbox label="I am seventeen or older" name="old" required /><GlassFormMessage /><GlassFormSubmit pendingLabel="Sending">Send me a code</GlassFormSubmit></div></GlassForm>
      : <><GlassDialogDescription>It went to {draft.email}. (It is 1234.)</GlassDialogDescription><GlassField invalid={wrong}><GlassFieldLabel>Code</GlassFieldLabel><GlassOtpInput autoFocus length={4} value={code} onValueChange={(v) => { setCode(v); setWrong(false) }} onComplete={async (v: string) => { await new Promise((r) => setTimeout(r, 400)); if (v !== '1234') { setWrong(true); return } setJoin(false); setStep('form'); setCode(''); setMe({ email: draft.email, gear: draft.gear }); setRound((n) => n + 1); setTour(true) }} /><GlassFieldError match={wrong}>That is not it.</GlassFieldError></GlassField><GlassDialogFooter><GlassButton onClick={() => setStep('form')}>Back</GlassButton></GlassDialogFooter></>}</GlassDialogContent></GlassDialog>
    <GlassDialog open={crop} onOpenChange={setCrop}><GlassDialogContent><GlassDialogTitle>Your picture</GlassDialogTitle><GlassImageCropper ref={cropper} src={src} shape="round" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" action={async () => { const f = await cropper.current?.getCropped({ type: 'image/webp', width: 256 }); if (f) setPic([f]) }}>Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassTour open={tour} onOpenChange={setTour} steps={[{ title: 'Welcome', content: 'Two things.' }, { target: '#ring', title: 'How far you are' }, { target: '#list', title: 'Tick what you did', side: 'top' }]} /><GlassToaster toaster={toast} title="Notes" /></div>
}
