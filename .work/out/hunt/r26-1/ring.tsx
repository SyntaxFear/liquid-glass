import { useEffect, useRef, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import O1 from '@/docs/demos/glass-onboarding-checklist-basic'
import O2 from '@/docs/demos/glass-onboarding-checklist-corner'
import K1 from '@/docs/demos/glass-number-keypad-basic'
import K2 from '@/docs/demos/glass-number-keypad-amount'
import K3 from '@/docs/demos/glass-number-keypad-phone'
import P1 from '@/docs/demos/glass-scroll-progress-basic'
import P2 from '@/docs/demos/glass-scroll-progress-article'
import I1 from '@/docs/demos/glass-icon-picker-basic'
import I2 from '@/docs/demos/glass-icon-picker-panel'
import L1 from '@/docs/demos/glass-lyrics-basic'
import L2 from '@/docs/demos/glass-lyrics-translation'
import C1 from '@/docs/demos/glass-country-picker-basic'
import C2 from '@/docs/demos/glass-country-picker-form'
import C3 from '@/docs/demos/glass-country-picker-several'
const w = () => window as any
const Head = ({ title }: { title: string }) => <header className="mb-6 flex items-center justify-between"><h1 className="text-xl font-semibold">{title}</h1><GlassButton size="sm">Menu</GlassButton></header>
export const DemosO = () => <div className="flex flex-col items-center gap-8"><O1 /><O2 /><K1 /><K2 /><K3 /></div>
export const DemosI = () => <div className="flex flex-col items-center gap-8"><P1 /><P2 /><I1 /><I2 /></div>
export const DemosL = () => <div className="flex flex-col items-center gap-8"><L1 /><L2 /><C1 /><C2 /><C3 /></div>

/** The first steps, kept on a server that answers after 150 ms and read again on load. */
export function Steps() {
  const [steps, setSteps] = useState<string[] | undefined>(); const [gone, setGone] = useState(false)
  const save = (next: string[]) => { localStorage.setItem('s', JSON.stringify(next)); setTimeout(() => setSteps(next), 150) }
  useEffect(() => { const t = setTimeout(() => setSteps(JSON.parse(localStorage.getItem('s') ?? '["home"]')), 300); return () => clearTimeout(t) }, [])
  const done = (s: string) => save([...(steps ?? []), s])
  return <div><Head title="Trips" />{!steps ? 'Loading' : gone ? <GlassButton onClick={() => setGone(false)}>First steps</GlassButton> : <GlassOnboardingChecklist title="Get ready to travel" doneTitle="You are ready" value={steps} onValueChange={save} onDismiss={() => setGone(true)} className="w-full sm:w-88" steps={[
    { value: 'home', label: 'Say where you start', description: 'So that we know your station.' },
    { value: 'friends', label: 'Bring your friends', description: 'They see the plan and can add to it.', action: <GlassSheet><GlassSheetTrigger>Invite</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Invite friends</GlassSheetTitle><GlassInput aria-label="Mail" /><GlassButton onClick={() => done('friends')}>Send</GlassButton></GlassSheetContent></GlassSheet> },
    { value: 'pay', label: 'Add a card', description: 'Pay in one press.', action: <GlassSoftButton onClick={() => done('pay')}>Add it</GlassSoftButton> }]} />}<p className="mt-6">Your next trips stand here.</p></div>
}
/** Unlock with a PIN: wrong twice, then right. */
export function Pin() {
  const [pin, setPin] = useState(''); const [state, setState] = useState<'ask' | 'busy' | 'wrong' | 'open'>('ask')
  if (state === 'open') return <div><Head title="Bank" /><p id="open">Balance</p><GlassButton onClick={() => { setState('ask'); setPin('') }}>Lock</GlassButton></div>
  return <div className="flex flex-col items-center gap-4"><Head title="Bank" /><GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} invalid={state === 'wrong'} /><p role="status" id="st">{state}</p>
    <GlassNumberKeypad value={pin} onValueChange={(v) => { setPin(v); if (state === 'wrong') setState('ask') }} maxLength={4} disabled={state === 'busy'} onComplete={async (v) => { setState('busy'); await new Promise((d) => setTimeout(d, 400)); setPin(''); setState(v === '2580' ? 'open' : 'wrong') }} corner={<GlassSoftButton variant="bare" size="sm">Forgot</GlassSoftButton>} /></div>
}
export function Amount() { const [a, setA] = useState('') ; return <div lang="de" className="flex flex-col items-center gap-4"><output className="text-4xl">{a || '0'}</output><GlassNumberKeypad type="decimal" locale="de" maxLength={5} value={a} onValueChange={setA} className="w-full max-w-72" /></div> }
/** An article under a bar; the next one is read on the same page. */
const TEXT = ['Bread at five', 'Rain in Mestia']
export function Article() {
  const [n, setN] = useState(0); const [more, setMore] = useState(0)
  return <div><div className="sticky top-0 z-40 flex h-14 items-center bg-white/90 dark:bg-black/80">News</div><GlassScrollProgress from="article" className="top-14" />
    <article key={n} className="max-w-xl space-y-4 text-[17px] leading-7"><h1 className="text-3xl font-semibold">{TEXT[n]}</h1>{Array.from({ length: 14 + n * 10 }, (_, i) => <p key={i}>Mix the flour and the water before you go to bed, and leave the salt out. It will look like nothing at all. That is right. At four, add the salt and the yeast and fold it over itself.</p>)}</article>
    <GlassButton onClick={() => { setN(1 - n); scrollTo(0, 0) }}>Next article</GlassButton><GlassButton onClick={() => setMore(more + 5)}>More comments</GlassButton>{Array.from({ length: 10 + more }, (_, i) => <p key={i} className="py-4">Comment {i}</p>)}</div>
}
const S = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
const ICONS: GlassIcon[] = Array.from({ length: 120 }, (_, i) => ({ name: ['sun', 'cloud-rain', 'ArrowLeftIcon', 'folder', 'star', 'home2'][i % 6] + (i < 6 ? '' : `-${i}`), icon: S(`M${4 + i % 5} 4h12v${6 + i % 9}h-9z`), group: ['Weather', 'Weather', 'Arrows', 'Files', 'Files', 'Places'][i % 6], keywords: i % 6 === 0 ? ['day'] : undefined }))
export function Folder() {
  const [list, setList] = useState([{ n: 'Invoices', i: 'folder' as string | null }, { n: 'Trips', i: 'star-10' as string | null }])
  return <div><Head title="Folders" /><GlassPanel className="flex flex-col gap-2 p-4">{list.map((f, k) => <div key={k} className="flex items-center gap-3"><GlassIconPicker aria-label={`Icon of ${f.n}`} icons={ICONS} suggested={['folder', 'star']} value={f.i} onValueChange={(i) => setList((l) => l.map((x, j) => (j === k ? { ...x, i } : x)))} /><span className="flex-1">{f.n}</span><span data-v="">{String(f.i)}</span></div>)}</GlassPanel>
    <GlassDialog><GlassDialogTrigger>New folder</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>New folder</GlassDialogTitle><form className="flex items-center gap-3" onSubmit={(e) => { e.preventDefault(); w().f = [...new FormData(e.currentTarget)].join(';') }}><GlassIconPicker icons={ICONS} name="icon" required /><GlassInput name="name" aria-label="Name" className="flex-1" /><GlassButton type="submit">Add</GlassButton></form></GlassDialogContent></GlassDialog></div>
}
const SONG = Array.from({ length: 24 }, (_, i) => ({ time: i * 2, text: i % 7 === 6 ? '' : `Line ${i} of the last tram that leaves at two` }))
export function Words() {
  const [t, setT] = useState(0); const [on, setOn] = useState(false); const [song, setSong] = useState(0); const [shown, setShown] = useState(true)
  useEffect(() => { if (!on) return; const k = setInterval(() => setT((x) => x + 0.25), 125); return () => clearInterval(k) }, [on])
  useEffect(() => { w().seek = setT }, [])
  return <div><Head title="Player" /><div className="mb-3 flex gap-2"><GlassButton onClick={() => setOn(!on)}>{on ? 'Pause' : 'Play'}</GlassButton><GlassButton onClick={() => { setSong(1 - song); setT(0) }}>Next song</GlassButton><GlassButton onClick={() => setShown(!shown)}>Words</GlassButton></div><p id="t">{t}</p>{shown && <GlassLyrics value={t} onValueChange={setT} lines={song ? SONG.slice(0, 10).map((l) => ({ ...l, text: l.text.replace('Line', 'Zeile') })) : SONG} className="max-w-md" />}</div>
}
export function Address() {
  const [c, setC] = useState<string | null>('ge'); const [sent, setSent] = useState('')
  return <div><Head title="Delivery" /><GlassPanel className="max-w-md p-5"><form onSubmit={(e) => { e.preventDefault(); setSent([...new FormData(e.currentTarget)].join(';')) }} className="flex flex-col gap-4"><GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker value={c} onValueChange={setC} required suggested={['GE', 'TR']} className="w-full" /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField><GlassButton type="submit">Save</GlassButton></form></GlassPanel><p id="c">{String(c)}</p><p id="sent">{sent}</p></div>
}
