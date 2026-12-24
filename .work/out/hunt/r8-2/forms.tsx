// @ts-nocheck
// Three forms as a developer writes them from our docs. ?d=Signup|Checkout|Settings
import * as React from 'react'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow, GlassFieldset, GlassFieldsetLegend } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const w = window as any
w.sent = []; w.calls = 0
const after = (ms) => new Promise((r) => setTimeout(r, ms))
const CITIES = ['Lisbon', 'Oslo', 'Tbilisi', 'Istanbul', 'Kyoto', 'Porto', 'Bergen', 'Batumi'].map((c) => ({ value: c.toLowerCase(), label: c }))
const Page = ({ children }) => <main className="mx-auto w-full max-w-xl p-6 pb-40">{children}</main>
const full = 'w-full'
const L = GlassFieldLabel, E = GlassFieldError, F = GlassField

// ── 1. Sign-up: GlassForm, everything uncontrolled, the browser's checks, a server that refuses ──
export function Signup() {
  const [n, again] = useState(0)
  return (
    <Page>
      <h1 className="mb-6 text-2xl font-semibold">Create an account</h1>
      <GlassForm
        key={n}
        summary="Check these fields"
        onSubmitError={(e) => (w.threw = String(e))}
        onSubmit={async (values) => {
          w.calls++
          w.sent.push(Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v instanceof File ? `file:${v.name}` : v])))
          await after(w.wait ?? 700)
          if (w.answer) { const a = w.answer; if (a.throw) throw new Error('500'); return a }
        }}
      >
        <F name="name"><L>Name</L><GlassInput required autoComplete="name" className={full} /><E match="valueMissing">Enter your name.</E></F>
        <F name="email"><L>Email</L><GlassInput type="email" required className={full} /><GlassFieldHint>For the receipt.</GlassFieldHint><E match="valueMissing">Enter your email.</E><E match="typeMismatch">Enter a whole address.</E></F>
        <F name="password"><L>Password</L><GlassPasswordInput required minLength={8} strength className={full} /><E match="valueMissing">Choose a password.</E><E match="tooShort">Eight letters or more.</E></F>
        <F name="phone"><L>Phone</L><GlassPhoneInput defaultCountry="GE" required className={full} /><E>Enter your phone number.</E></F>
        <F name="birthday"><L>Birthday</L><GlassDatePicker required max="2020-01-01" className={full} /><E>Enter your birthday.</E></F>
        <F name="city"><L>City</L><GlassCombobox options={CITIES} required className={full} /><E>Choose your city.</E></F>
        <F name="language"><L>Language</L><GlassSelect label="Language" required className={full} placeholder="Choose" options={[{ value: 'en', label: 'English' }, { value: 'tr', label: 'Türkçe' }]} /><E>Choose a language.</E></F>
        <F name="plan"><L>Plan</L><GlassChoiceCardGroup required><GlassChoiceCard value="free" title="Free" /><GlassChoiceCard value="pro" title="Pro" trailing="€9" /></GlassChoiceCardGroup><E>Choose a plan.</E></F>
        <F name="heard"><L>How did you hear of us?</L><RadioGroup label={null} value="" required options={[{ value: 'friend', label: 'A friend' }, { value: 'web', label: 'The web' }]} /><E>Choose one.</E></F>
        <F name="photo"><L optional="Optional">Photo</L><GlassFileUpload size="sm" accept="image/*" className={full} /></F>
        <F name="code"><L>Invitation code</L><GlassOtpInput length={4} required /><E>Enter the four digits.</E></F>
        <F name="news" orientation="horizontal"><L>Newsletter</L><GlassFieldHint>Once a month.</GlassFieldHint><Switch label="" /></F>
        <F name="terms"><Checkbox label="I accept the terms" checked={false} required /><E>Accept the terms to go on.</E></F>
        <GlassFormMessage sent="Welcome." />
        <div className="flex gap-3"><GlassFormSubmit pendingLabel="Creating" successLabel="Created">Create account</GlassFormSubmit><GlassFormReset /></div>
      </GlassForm>
    </Page>
  )
}

// ── 2. Checkout: react-hook-form and zod, three steps, prefilled by a server with null and undefined ──
const schema = z.object({
  name: z.string({ error: 'Enter your name.' }).min(1, 'Enter your name.'),
  email: z.string({ error: 'Enter your email.' }).min(1, 'Enter your email.').email('Enter a whole address.'),
  phone: z.string({ error: 'Enter your phone.' }).min(1, 'Enter your phone.').min(8, 'Too short.'),
  street: z.string({ error: 'Enter your street.' }).min(3, 'Enter your street.'),
  city: z.string({ error: 'Choose a city.' }),
  country: z.string({ error: 'Choose a country.' }),
  delivery: z.enum(['post', 'courier'], { error: 'Choose how it comes.' }),
  day: z.string({ error: 'Choose a day.' }),
  time: z.string({ error: 'Choose a time.' }),
  stay: z.array(z.string(), { error: 'Choose your days.' }).length(2),
  gifts: z.array(z.string(), { error: 'Choose one gift.' }).min(1, 'Choose one gift.').max(2, 'Two at the most.'),
  quantity: z.number({ error: 'How many?' }).min(1, 'One at least.').max(9, 'Nine at the most.'),
  card: z.string({ error: 'Enter the card number.' }).min(1, 'Enter the card number.').regex(/^\d{4} \d{4} \d{4} \d{4}$/, 'Sixteen digits.'),
  pin: z.string({ error: 'Enter the code.' }).length(4, 'Four digits.'),
  pay: z.enum(['card', 'bank'], { error: 'Choose how you pay.' }),
  note: z.string().max(20, 'Twenty letters at the most.').nullish(),
  rating: z.number({ error: 'Give us a star.' }),
  signature: z.object({}, { error: 'Sign here.' }).loose(),
  terms: z.literal(true, { error: 'Accept the terms.' }),
})
const resolver = async (values) => {
  const r = schema.safeParse(values)
  if (r.success) return { values: r.data, errors: {} }
  const errors = {}
  for (const i of r.error.issues) errors[i.path[0]] ??= { type: i.code, message: i.message }
  return { values: {}, errors }
}
const STEPS = [['name', 'email', 'phone', 'street', 'city', 'country'], ['delivery', 'day', 'time', 'stay', 'gifts', 'quantity'], ['card', 'pin', 'pay', 'note', 'rating', 'signature', 'terms']]
const empty = (v) => Object.fromEntries(STEPS.flat().map((k) => [k, v]))
const full3 = { name: 'Mina', email: 'mina@example.com', phone: '+995555123456', street: 'Rustaveli 1', city: 'tbilisi', country: 'ge', delivery: 'post', day: '2027-03-04', time: '10:30', stay: ['2027-03-04', '2027-03-06'], gifts: ['card'], quantity: 2, card: '4242 4242 4242 4242', pin: '1234', pay: 'card', note: 'Ring twice', rating: 4, signature: { text: 'Mina' }, terms: true }
const q = new URLSearchParams(location.search)
const START = { null: empty(null), undefined: empty(undefined), full: full3 }[q.get('at') ?? 'null'] ?? empty(null)
export function Checkout() {
  const f = useForm({ resolver, defaultValues: START, mode: 'onChange' })
  w.f = f
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = f
  const [step, setStep] = useState('0')
  const [done, setDone] = useState(false)
  const at = +step
  const next = async () => { if (await f.trigger(STEPS[at], { shouldFocus: true })) setStep(String(at + 1)) }
  const C = ({ name, label, children, ...p }) => null
  const field = (name, label, make, more) => (
    <Controller key={name} name={name} control={control} render={({ field, fieldState }) => (
      <F invalid={fieldState.invalid} {...more}>{label && <L>{label}</L>}{make(field)}<E>{fieldState.error?.message}</E></F>
    )} />
  )
  return (
    <Page>
      <h1 className="mb-6 text-2xl font-semibold">Checkout</h1>
      <GlassStepper aria-label="Checkout" value={step} onValueChange={setStep} steps={[{ value: '0', label: 'Address' }, { value: '1', label: 'Delivery' }, { value: '2', label: 'Payment' }]} className="mb-8" />
      <form noValidate className="flex flex-col gap-6" onSubmit={handleSubmit(async (v) => { w.calls++; w.sent.push(v); await after(700); if (w.answer) { for (const [k, message] of Object.entries(w.answer)) f.setError(k, { message }, { shouldFocus: true }); return } setDone(true) })}>
        {at === 0 && <>
          <F invalid={!!errors.name}><L>Name</L><GlassInput {...register('name')} className={full} /><E>{errors.name?.message}</E></F>
          <F invalid={!!errors.email}><L>Email</L><GlassInput type="email" {...register('email')} className={full} /><E>{errors.email?.message}</E></F>
          {field('phone', 'Phone', ({ onChange, ...r }) => <GlassPhoneInput defaultCountry="GE" {...r} onValueChange={(v) => onChange(v)} className={full} />)}
          <F invalid={!!errors.street}><L>Street</L><GlassTextarea {...register('street')} className={full} /><E>{errors.street?.message}</E></F>
          {field('city', 'City', ({ onChange, ...r }) => <GlassCombobox options={CITIES} {...r} onValueChange={(v) => onChange(v)} className={full} />)}
          {field('country', 'Country', ({ onChange, ...r }) => <GlassSelect label="Country" placeholder="Choose" options={[{ value: 'ge', label: 'Georgia' }, { value: 'no', label: 'Norway' }]} {...r} onValueChange={(v) => onChange(v)} className={full} />)}
        </>}
        {at === 1 && <>
          {field('delivery', 'Delivery', ({ onChange, ...r }) => <GlassChoiceCardGroup {...r} onValueChange={(v) => onChange(v)}><GlassChoiceCard value="post" title="Post" /><GlassChoiceCard value="courier" title="Courier" /></GlassChoiceCardGroup>)}
          {field('day', 'Day', ({ onChange, ...r }) => <GlassDatePicker {...r} onValueChange={(v) => onChange(v)} className={full} />)}
          {field('time', 'Time', ({ onChange, ...r }) => <GlassTimePicker {...r} onValueChange={(v) => onChange(v)} className={full} />)}
          {field('stay', 'Stay', ({ onChange, ...r }) => <GlassDateRangePicker {...r} onValueChange={(v) => onChange(v)} className={full} />)}
          {field('gifts', 'Gifts', ({ onChange, ...r }) => <GlassMultiSelect options={[{ value: 'card', label: 'A card' }, { value: 'wrap', label: 'Wrapping' }, { value: 'bow', label: 'A bow' }]} {...r} onValueChange={(v) => onChange(v)} className={full} />)}
          {field('quantity', 'Quantity', ({ onChange, ...r }) => <GlassNumberInput {...r} onValueChange={(v) => onChange(v)} />)}
        </>}
        {at === 2 && <>
          {field('card', 'Card number', ({ onChange, ...r }) => <GlassInput inputMode="numeric" {...r} value={r.value ?? ''} onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '))} className={full} />)}
          {field('pin', 'Code', ({ onChange, ...r }) => <GlassOtpInput length={4} {...r} onValueChange={(v) => onChange(v)} />)}
          {field('pay', 'Pay by', ({ onChange, value, name }) => <RadioGroup label={null} name={name} value={value ?? ''} onChange={onChange} options={[{ value: 'card', label: 'Card' }, { value: 'bank', label: 'Bank' }]} />)}
          <F invalid={!!errors.note}><L optional="Optional">Note</L><GlassTextarea {...register('note')} className={full} /><E>{errors.note?.message}</E></F>
          {field('rating', 'How was it?', ({ onChange, ...r }) => <GlassRating {...r} onValueChange={(v) => onChange(v)} />)}
          {field('signature', 'Signature', ({ onChange, ...r }) => <GlassSignaturePad {...r} onValueChange={(v) => onChange(v)} className={full} />)}
          {field('terms', null, ({ onChange, value, name }) => <Checkbox label="I accept the terms" name={name} checked={!!value} onChange={onChange} />)}
        </>}
        <div className="flex gap-3">
          {at > 0 && <GlassButton type="button" onClick={() => setStep(String(at - 1))}>Back</GlassButton>}
          {at < 2 ? <GlassButton key="next" type="button" onClick={next}>Next</GlassButton> : <GlassButton key="pay" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Paying' : 'Pay'}</GlassButton>}
          <GlassButton type="button" onClick={() => { f.reset(); setDone(false) }}>Reset</GlassButton>
        </div>
        <p role="status">{done && 'Paid.'}</p>
      </form>
    </Page>
  )
}

// ── 3. Settings: plain state, a server's answer, one page, two languages ──
const T = {
  en: { h: 'Settings', name: 'Display name', bio: 'About you', site: 'Website', age: 'Age', zone: 'Time zone', roles: 'Roles', tags: 'Interests', colour: 'Accent colour', volume: 'Volume', gain: 'Gain', quiet: 'Quiet from', birthday: 'Birthday', wake: 'Wake me at', post: 'Signature', mail: 'Weekly mail', theme: 'Theme', density: 'Density', folder: 'Start folder', score: 'Rate us', view: 'View', phone: 'Phone', pass: 'New password', save: 'Save', reset: 'Undo changes', needed: 'This is needed.', choose: 'Choose', light: 'Light', dark: 'Dark', day: 'Day', week: 'Week', saved: 'Saved.' },
  tr: { h: 'Ayarlar', name: 'Görünen ad', bio: 'Hakkında', site: 'Web sitesi', age: 'Yaş', zone: 'Saat dilimi', roles: 'Roller', tags: 'İlgi alanları', colour: 'Vurgu rengi', volume: 'Ses', gain: 'Kazanç', quiet: 'Sessizlik başlangıcı', birthday: 'Doğum günü', wake: 'Beni uyandır', post: 'İmza', mail: 'Haftalık e-posta', theme: 'Tema', density: 'Yoğunluk', folder: 'Başlangıç klasörü', score: 'Bizi puanla', view: 'Görünüm', phone: 'Telefon', pass: 'Yeni parola', save: 'Kaydet', reset: 'Değişiklikleri geri al', needed: 'Bu gerekli.', choose: 'Seç', light: 'Açık', dark: 'Koyu', day: 'Gün', week: 'Hafta', saved: 'Kaydedildi.' },
}
export const SERVER = { name: 'Mina', bio: 'I sail.', site: 'example.com', age: 30, zone: 'lisbon', roles: ['admin'], tags: ['sea'], colour: '#1e6ef4', volume: 40, gain: 20, quiet: '22:00', birthday: '1996-05-04', wake: '07:30', post: '<p>Regards</p>', mail: true, theme: 'light', density: 'day', folder: 'lisbon', score: 3, view: 'day', phone: '+995555123456', pass: '' }
const KEYS = Object.keys(SERVER)
const first = { null: Object.fromEntries(KEYS.map((k) => [k, null])), undefined: {}, full: SERVER }[q.get('at') ?? 'full'] ?? SERVER
export function Settings() {
  const [lang, setLang] = useState(q.get('lang') ?? 'en')
  React.useEffect(() => { document.documentElement.lang = lang }, [lang])
  const t = T[lang]
  const [v, setV] = useState(first)
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  w.v = v; w.setV = setV; w.setErrors = setErrors
  const set = (k) => (x) => { setSaved(false); setV((o) => ({ ...o, [k]: x })); setErrors(({ [k]: _, ...o }) => o) }
  const save = async (e) => {
    e.preventDefault()
    if (busy) return
    setBusy(true); setErrors({})
    w.calls++; w.sent.push(v); w.form = Object.fromEntries(new FormData(e.currentTarget))
    await after(700)
    setBusy(false)
    if (w.answer) setErrors(w.answer); else setSaved(true)
  }
  const cities = CITIES
  const p = (k) => ({ value: v[k], onValueChange: set(k) })
  const row = (k, c, more) => <F key={k} name={k} invalid={!!errors[k]} disabled={busy} {...more}><L>{t[k]}</L>{c}<E>{errors[k]}</E></F>
  return (
    <Page>
      <div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-semibold">{t.h}</h1><GlassButton onClick={() => setLang(lang === 'en' ? 'tr' : 'en')} aria-label="Language">{lang}</GlassButton></div>
      <form noValidate className="flex flex-col gap-6" onSubmit={save}>
        <GlassFieldset><GlassFieldsetLegend>{t.name}</GlassFieldsetLegend>
          {row('name', <GlassInput {...p('name')} className={full} />)}
          {row('bio', <GlassTextarea {...p('bio')} className={full} />)}
          {row('site', <GlassInputGroup className={full}><GlassInputGroupText>https://</GlassInputGroupText><GlassInputGroupInput {...p('site')} /></GlassInputGroup>)}
          {row('phone', <GlassPhoneInput {...p('phone')} className={full} />)}
          {row('pass', <GlassPasswordInput {...p('pass')} className={full} />)}
        </GlassFieldset>
        <GlassFieldRow>{row('age', <GlassNumberInput {...p('age')} className={full} />)}{row('birthday', <GlassDatePicker {...p('birthday')} className={full} />)}</GlassFieldRow>
        {row('zone', <GlassSelect label={t.zone} placeholder={t.choose} options={cities} {...p('zone')} className={full} />)}
        {row('folder', <GlassNativeSelect placeholder={t.choose} options={cities} {...p('folder')} className={full} />)}
        {row('roles', <GlassMultiSelect options={[{ value: 'admin', label: 'Admin' }, { value: 'edit', label: 'Editor' }]} {...p('roles')} className={full} />)}
        {row('tags', <GlassTagsInput {...p('tags')} className={full} />)}
        {row('colour', <GlassColorPicker {...p('colour')} />)}
        {row('volume', <RangeSlider label={null} value={v.volume ?? undefined} onChange={set('volume')} />)}
        {row('gain', <GlassKnob {...p('gain')} />)}
        {row('quiet', <GlassTimePicker {...p('quiet')} className={full} />)}
        {row('wake', <GlassDateReel mode="time" {...p('wake')} />)}
        {row('post', <GlassRichTextEditor {...p('post')} />)}
        {row('mail', <Switch label="" checked={!!v.mail} onChange={set('mail')} />, { orientation: 'horizontal' })}
        {row('theme', <RadioGroup label={null} value={v.theme ?? ''} onChange={set('theme')} options={[{ value: 'light', label: t.light }, { value: 'dark', label: t.dark }]} />)}
        {row('density', <GlassToggleGroup {...p('density')}><GlassToggleGroupItem value="day">{t.day}</GlassToggleGroupItem><GlassToggleGroupItem value="week">{t.week}</GlassToggleGroupItem></GlassToggleGroup>)}
        {row('score', <GlassRating {...p('score')} />)}
        {row('view', <GlassListbox options={[{ value: 'day', label: t.day }, { value: 'week', label: t.week }]} {...p('view')} />)}
        <div className="flex gap-3"><GlassButton type="submit" disabled={busy}>{t.save}</GlassButton><GlassButton type="button" onClick={() => { setV(first); setErrors({}) }}>{t.reset}</GlassButton></div>
        <GlassFormMessage tone="green">{saved && t.saved}</GlassFormMessage>
      </form>
    </Page>
  )
}

// ── a required Radio Group alone, in every way ──
export function Radios() {
  const [v, setV] = useState('')
  const opts = [{ value: 'friend', label: 'A friend' }, { value: 'web', label: 'The web' }]
  const mk = (id, c, name = 'heard') => <div data-c={id}><GlassForm onSubmit={(x) => { w.sent.push([id, x]) }}><F name={name}><L>{id}</L>{c}<E>Choose one.</E></F><F name="other"><L>Other</L><GlassInput required /></F><GlassFormSubmit /></GlassForm></div>
  return <Page>{mk('own', <RadioGroup label={null} value="" required options={opts} />)}{mk('kept', <RadioGroup label={null} value={v} onChange={setV} required options={opts} />)}{mk('named', <RadioGroup label={null} name="heard" value="" required options={opts} />)}{mk('cards', <GlassChoiceCardGroup required><GlassChoiceCard value="a" title="A friend" /><GlassChoiceCard value="b" title="The web" /></GlassChoiceCardGroup>)}</Page>
}

// ── every control that is `required`, whose value the parent keeps, from `null` to a choice ──
const TWO = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }]
export const MADE = {
  Radio: (v, set) => <RadioGroup label={null} value={v ?? ''} onChange={set} required options={TWO} />,
  Cards: (v, set) => <GlassChoiceCardGroup value={v} onValueChange={set} required><GlassChoiceCard value="a" title="Alpha" /><GlassChoiceCard value="b" title="Beta" /></GlassChoiceCardGroup>,
  CardsMany: (v, set) => <GlassChoiceCardGroup multiple value={v ?? []} onValueChange={set} required><GlassChoiceCard value="a" title="Alpha" /><GlassChoiceCard value="b" title="Beta" /></GlassChoiceCardGroup>,
  Listbox: (v, set) => <GlassListbox value={v} onValueChange={set} required options={TWO} />,
  Select: (v, set) => <GlassSelect label="Select" placeholder="Choose" value={v} onValueChange={set} required options={TWO} />,
  Combobox: (v, set) => <GlassCombobox value={v} onValueChange={set} required options={TWO} />,
  Multi: (v, set) => <GlassMultiSelect value={v ?? []} onValueChange={set} required options={TWO} />,
  Native: (v, set) => <GlassNativeSelect placeholder="Choose" value={v} onValueChange={set} required options={TWO} />,
  Rating: (v, set) => <GlassRating value={v} onValueChange={set} required />,
  Date: (v, set) => <GlassDatePicker value={v} onValueChange={set} required />,
  Range: (v, set) => <GlassDateRangePicker value={v} onValueChange={set} required />,
  Time: (v, set) => <GlassTimePicker value={v} onValueChange={set} required />,
  Check: (v, set) => <Checkbox label="Beta" checked={!!v} onChange={set} required />,
  Number: (v, set) => <GlassNumberInput value={v} onValueChange={set} required />,
  Otp: (v, set) => <GlassOtpInput length={4} value={v} onValueChange={set} required />,
  Tags: (v, set) => <GlassTagsInput value={v ?? []} onValueChange={set} required />,
  Phone: (v, set) => <GlassPhoneInput defaultCountry="GE" value={v} onValueChange={(x) => set(x)} required />,
  Sign: (v, set) => <GlassSignaturePad value={v} onValueChange={set} required />,
  File: (v, set) => <GlassFileUpload size="sm" value={v ?? []} onValueChange={set} required />,
  Area: (v, set) => <GlassTextarea value={v} onValueChange={set} required />,
}
const One = ({ id, server }) => {
  const [v, set] = useState(id === 'Otp' ? '' : id === 'Phone' ? '' : null)
  w.S = { ...w.S, [id]: v }
  return <div data-c={id} className="pb-8"><GlassForm noValidate={!!server} onSubmit={() => (server ? { x: 'The server says no.' } : undefined)}><F name="x"><L>{id}</L>{MADE[id](v, set)}{!server && <E>Needed.</E>}</F><GlassFormSubmit /></GlassForm></div>
}
export const Every = () => <Page>{Object.keys(MADE).map((id) => <One key={id} id={id} server={q.get('at') === 'server'} />)}</Page>

// ── what a form library's `ref` can do: `field.ref` of each control, and `focus()` on it ──
export const Refs = () => { const r = React.useRef({}); w.refs = r.current
  return <Page>{Object.entries(MADE).map(([id, make]) => { const el = make(id === 'Check' ? false : null, () => {}); return <F key={id} name={id}><L>{id}</L>{React.cloneElement(el, { ref: (e) => { r.current[id] = e } })}</F> })}</Page> }

export function Reels() {
  const [a, setA] = useState(null), [b, setB] = useState(null)
  w.a = [a, b]
  return <Page><F name="wake"><L>Wake me at</L><GlassDateReel mode="time" value={a} onValueChange={setA} /></F><div className="h-8" /><F name="day"><L>Day</L><GlassDateReel mode="date" value={b} onValueChange={setB} /></F><button onClick={() => { setA(null); setB(null) }}>None</button></Page>
}

// ── react-hook-form, one control wrong at a time at the top of a long form: where does the focus go? ──
export function Focus() {
  const [id, setId] = useState('Select'), [line, setLine] = useState(false)
  w.pick = (a, b) => (setId(a), setLine(b))
  return <FocusForm key={id + line} id={id} line={line} />
}
const FocusForm = ({ id, line }) => {
  const f = useForm({ defaultValues: { x: null, name: '' } })
  const wrong = (e) => { const form = e?.target ?? document.querySelector('form'); setTimeout(() => form.querySelector('[data-slot=field][data-invalid] :is(input,textarea,select,button,[tabindex="0"]):not([type=hidden],[aria-hidden=true],[tabindex="-1"])')?.focus()) }
  return <Page><form noValidate onSubmit={f.handleSubmit(() => {}, line ? (_, e) => wrong(e) : undefined)}>
    <Controller name="x" control={f.control} rules={{ validate: (v) => (v == null || v === false || v.length === 0 ? 'Needed.' : true) }} render={({ field: { value, onChange, onBlur, ref }, fieldState }) => <F name="x" invalid={fieldState.invalid}><L>{id}</L>{React.cloneElement(MADE[id](value, onChange), { ref, onBlur, required: undefined })}<E>{fieldState.error?.message}</E></F>} />
    <div style={{ height: 1400 }} /><GlassButton type="submit">Save</GlassButton></form></Page>
}
