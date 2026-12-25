import { version, useEffect, startTransition, useActionState, useOptimistic, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const wait = (n = 500) => new Promise((r) => setTimeout(r, n))
const opts = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]
const W: any = window

/** The way React's and Next's docs write it: the action answers with an error AND what was sent, which goes back in as `defaultValue`. */
type S = { error?: string; v: Record<string, any>; n: number }
export function Echo() {
  const [state, action, pending] = useActionState(async (was: S, data: FormData): Promise<S> => {
    await wait()
    const v: any = {}; for (const k of new Set(data.keys())) v[k] = data.getAll(k).length > 1 || ['multi', 'tags'].includes(k) ? data.getAll(k) : data.get(k)
    W.sent = v
    return { error: 'That name is taken.', v, n: was.n + 1 }
  }, { v: {}, n: 0 } as S)
  const v = state.v
  return (
    <form action={action} className="mx-auto grid max-w-3xl grid-cols-2 gap-4 p-6">
      <label>native <input name="native" defaultValue={v.native} className="border" /></label>
      <label>nsel <select name="nsel" defaultValue={v.nsel} key={v.nsel}><option value="a">A</option><option value="b">B</option></select></label>
      <GlassField name="text" invalid={!!state.error}><GlassFieldLabel>text</GlassFieldLabel><GlassInput defaultValue={v.text} className="w-full" /><GlassFieldError>{state.error}</GlassFieldError></GlassField>
      <GlassField name="area"><GlassFieldLabel>area</GlassFieldLabel><GlassTextarea defaultValue={v.area} className="w-full" /></GlassField>
      <GlassSelect label="select" name="select" options={opts} defaultValue={v.select} />
      <GlassNativeSelect aria-label="natsel" name="natsel" options={opts} defaultValue={v.natsel} />
      <GlassField name="num"><GlassFieldLabel>num</GlassFieldLabel><GlassNumberInput defaultValue={v.num ? +v.num : null} /></GlassField>
      <GlassField name="date"><GlassFieldLabel>date</GlassFieldLabel><GlassDatePicker defaultValue={v.date || null} /></GlassField>
      <GlassField name="time"><GlassFieldLabel>time</GlassFieldLabel><GlassTimePicker defaultValue={v.time || null} /></GlassField>
      <GlassField name="combo"><GlassFieldLabel>combo</GlassFieldLabel><GlassCombobox options={opts} defaultValue={v.combo || null} /></GlassField>
      <GlassField name="multi"><GlassFieldLabel>multi</GlassFieldLabel><GlassMultiSelect options={opts} defaultValue={v.multi ?? []} /></GlassField>
      <GlassField name="list"><GlassFieldLabel>list</GlassFieldLabel><GlassListbox options={opts} defaultValue={v.list ?? null} /></GlassField>
      <GlassField name="tags"><GlassFieldLabel>tags</GlassFieldLabel><GlassTagsInput defaultValue={v.tags ?? []} /></GlassField>
      <GlassField name="phone"><GlassFieldLabel>phone</GlassFieldLabel><GlassPhoneInput defaultValue={v.phone} /></GlassField>
      <GlassField name="pass"><GlassFieldLabel>pass</GlassFieldLabel><GlassPasswordInput defaultValue={v.pass} /></GlassField>
      <GlassField name="otp"><GlassFieldLabel>otp</GlassFieldLabel><GlassOtpInput length={4} defaultValue={v.otp} /></GlassField>
      <GlassField name="rate"><GlassFieldLabel>rate</GlassFieldLabel><GlassRating defaultValue={v.rate ? +v.rate : 0} /></GlassField>
      <GlassField name="color"><GlassFieldLabel>color</GlassFieldLabel><GlassColorPicker defaultValue={v.color ?? '#ff0000'} /></GlassField>
      <GlassField name="cards"><GlassFieldLabel>cards</GlassFieldLabel><GlassChoiceCardGroup defaultValue={v.cards ?? null}><GlassChoiceCard value="a" title="Alpha" /><GlassChoiceCard value="b" title="Beta" /></GlassChoiceCardGroup></GlassField>
      <Switch label="switch" name="switch" checked={v.switch === 'on'} />
      <Checkbox label="check" name="check" checked={v.check === 'on'} />
      <RadioGroup label="radio" name="radio" options={opts} value={v.radio ?? 'a'} />
      <RangeSlider label="range" name="range" value={v.range ? +v.range : 50} />
      <div className="col-span-2"><GlassRichTextEditor name="rich" aria-label="rich" defaultValue={v.rich ?? ''} /></div>
      <GlassButton type="submit" disabled={pending}>{pending ? 'Saving' : 'Save'}</GlassButton>
      <p data-n>{state.n}{state.error}</p>
    </form>
  )
}

/** Kept by yourself, in a form with an action: a native text field keeps its words when React resets the form after it. */
export function Kept() {
  const [t, setT] = useState(''), [s, setS] = useState<string | null>('a'), [d, setD] = useState<string | null>(null), [m, setM] = useState<string[]>([]), [w, setW] = useState(false), [n, setN] = useState<number | null>(2), [c, setC] = useState<string | null>(null), [r, setR] = useState('a'), [nat, setNat] = useState(''), [g, setG] = useState<string[]>([]), [st, setSt] = useState(0), [cl, setCl] = useState('#ff0000')
  W.kept = { t, s, d, m, w, n, c, r, nat, g, st, cl }
  return (
    <form action={async (data) => { await wait(900); W.sent = Object.fromEntries(data) }} className="mx-auto grid max-w-3xl grid-cols-2 gap-4 p-6">
      <input name="nat" aria-label="nat" value={nat} onChange={(e) => setNat(e.target.value)} className="border" />
      <GlassInput name="t" aria-label="t" value={t} onValueChange={setT} />
      <GlassSelect label="s" name="s" options={opts} value={s} onValueChange={setS} />
      <GlassDatePicker name="d" aria-label="d" value={d} onValueChange={setD} />
      <GlassMultiSelect name="m" aria-label="m" options={opts} value={m} onValueChange={setM} />
      <Switch label="w" name="w" checked={w} onChange={setW} />
      <GlassNumberInput name="n" aria-label="n" value={n} onValueChange={setN} />
      <GlassCombobox name="c" aria-label="c" options={opts} value={c} onValueChange={setC} />
      <RadioGroup label="r" name="r" options={opts} value={r} onChange={setR} />
      <GlassTagsInput name="g" aria-label="g" value={g} onValueChange={setG} />
      <GlassRating name="st" aria-label="st" value={st} onValueChange={(x: any) => setSt(x)} />
      <GlassColorPicker name="cl" aria-label="cl" value={cl} onValueChange={setCl} />
      <Submit />
    </form>
  )
}
function Submit() { const { pending } = useFormStatus(); (W.log ??= []).push(['kept', pending, Math.round(performance.now())]); return <GlassButton type="submit" disabled={pending}>{pending ? 'Saving' : 'Save'}</GlassButton> }

/** GlassForm with an action (its docs: "Left out, the form is the browser's own (action, method)"). */
export function KitForm() {
  const [state, action, pending] = useActionState(async (_: any, data: FormData) => { await wait(900); W.sent = Object.fromEntries(data); return data.get('email') === 'a@b.co' ? { email: 'Taken.' } : { ok: true } }, null as any)
  return (
    <GlassForm action={action} className="m-8 max-w-80">
      <GlassField name="email" invalid={!!state?.email}><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError>{state?.email}</GlassFieldError><GlassFieldError match="valueMissing">Needed.</GlassFieldError></GlassField>
      <GlassSelect label="City" name="city" options={opts} />
      <GlassFormMessage sent="You are in." />
      <GlassFormSubmit pendingLabel="Joining" successLabel="Joined">Join</GlassFormSubmit>
      <p data-s>{pending ? 'pending' : JSON.stringify(state)}</p>
    </GlassForm>
  )
}

/** useOptimistic: a like, a switch, tabs. */
export function Optimistic() {
  const [on, setOn] = useState(false), [tab, setTab] = useState('a'), [sel, setSel] = useState<string | null>('a'), [refuse, setRefuse] = useState(false)
  const [oOn, addOn] = useOptimistic(on), [oTab, addTab] = useOptimistic(tab), [oSel, addSel] = useOptimistic(sel)
  const go = (add: (v: any) => void, set: (v: any) => void) => (v: any) => startTransition(async () => { add(v); await wait(700); if (!refuse) startTransition(() => set(v)) })
  W.opt = { on, tab, sel, oOn, oTab, oSel }
  return (
    <div className="flex flex-col gap-6 p-8">
      <label><input type="checkbox" checked={refuse} onChange={(e) => setRefuse(e.target.checked)} />refuse</label>
      <input type="checkbox" aria-label="nat" checked={oOn} onChange={(e) => go(addOn, setOn)(e.target.checked)} />
      <Switch label="Live" checked={oOn} onChange={go(addOn, setOn)} />
      <Checkbox label="Tick" checked={oOn} onChange={go(addOn, setOn)} />
      <GlassTabs aria-label="Tabs" options={opts} value={oTab} onValueChange={go(addTab, setTab)} />
      <RadioGroup label="Radio" options={opts} value={oTab} onChange={go(addTab, setTab)} />
      <GlassSelect label="Sel" options={opts} value={oSel} onValueChange={go(addSel, setSel)} />
    </div>
  )
}

export function Two() {
  const [state, action] = useActionState(async (_: any, data: FormData) => ({ v: Object.fromEntries(data) as any, n: _.n + 1 }), { v: {}, n: 0 } as any)
  return (
    <form action={action} className="m-6 grid max-w-xl grid-cols-2 gap-4">
      <select name="nat" aria-label="nat" defaultValue={state.v.nat}><option value="a">A</option><option value="b">B</option></select>
      <GlassNativeSelect name="kit" aria-label="kit" options={opts} defaultValue={state.v.kit} />
      <GlassOtpInput name="otp" aria-label="otp" length={4} defaultValue={state.v.otp} />
      <GlassInput name="inp" aria-label="inp" defaultValue={state.v.inp} />
      <GlassButton type="submit">Save</GlassButton><p data-n>{state.n}</p>
    </form>
  )
}
export function Grid() {
  const [bad, setBad] = useState(false)
  return (
    <form className="m-6 grid max-w-xl grid-cols-2 gap-4" noValidate onSubmit={(e) => { e.preventDefault(); setBad(true) }}>
      <GlassField name="a" invalid={bad}><GlassFieldLabel>First name</GlassFieldLabel><GlassInput className="w-full" /><GlassFieldError>{bad ? 'Enter your first name.' : undefined}</GlassFieldError></GlassField>
      <GlassField name="b"><GlassFieldLabel>Last name</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
      <GlassButton type="submit">Save</GlassButton>
    </form>
  )
}
function Says({ id }: { id: string }) { const s = useFormStatus(); W[id] = [...(W[id] ?? []), s.pending]; return <i>{String(s.pending)}</i> }
export function Status() {
  const act = async () => { await wait(500) }
  const [, dis] = useActionState(async () => { await wait(500); return 1 }, 0)
  return <>
    <form action={act} data-f="plain"><button>go</button><Says id="s1" /></form>
    <form action={dis} data-f="state"><button>go</button><Says id="s2" /></form>
    <form action={act} data-f="kitbutton"><GlassButton type="submit">go</GlassButton><Says id="s3" /></form>
    <GlassForm action={act} data-f="kitform"><button>go</button><Says id="s4" /></GlassForm>
    <GlassForm action={act} data-f="both"><GlassFormSubmit>go</GlassFormSubmit><Says id="s5" /></GlassForm>
  </>
}
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
const Eff = () => { const [w, setW] = useState(false); useEffect(() => { setW(false) }, []); return w ? null : <b /> }
const Tick = () => { const [n, setN] = useState(0); useEffect(() => { const t = setInterval(() => setN((x) => x + 1), 300); return () => clearInterval(t) }, []); return <b>{n}</b> }
const Once = ({ p }: any) => { const [, setN] = useState(0); useEffect(() => { if (p) setN((x) => x + 1) }, [p]); return <b /> }
const Lab = ({ p }: any) => <span>{p ? 'Saving' : 'Save'}</span>
const V = ({ how }: { how: string }) => {
  const { pending } = useFormStatus(); (W.log ??= []).push([how, pending, Math.round(performance.now())])
  if (how === 'v0') return <><button>Save</button><span role="status">{pending ? 'Sending' : ''}</span></>
  if (how === 'v1') return <GlassButton type="submit">{pending ? <GlassSpinner size="sm" label="" /> : null}{pending ? 'Saving' : 'Save'}</GlassButton>
  if (how === 'v2') return <><GlassButton type="submit" aria-busy={pending || undefined}>Save</GlassButton><span role="status">{pending ? 'Sending' : ''}</span></>
  if (how === 'v3') return <><GlassButton type="submit">Save</GlassButton><span role="status">{pending ? 'Sending' : ''}</span></>
  if (how === 'v4') return <GlassButton type="submit" aria-busy={pending || undefined}>Save</GlassButton>
  if (how === 'v5') return <><button aria-busy={pending || undefined}>Save</button></>
  if (how === 'v7') return <GlassButton type="submit"><span>{pending ? 'Saving' : 'Save'}</span></GlassButton>
  if (how === 'v8') return <GlassButton type="submit" icon={<b>i</b>}>{pending ? 'Saving' : 'Save'}</GlassButton>
  if (how === 'v9') return <GlassButton type="submit"><Lab p={pending} /></GlassButton>
  if (how === 'v10') return <GlassButton type="submit" onClick={() => {}}>Save</GlassButton>
  if (how === 'v11') return <button><GlassSpinner size="sm" label="" />Save</button>
  if (how === 'v12') return <GlassButton type="submit" material="tinted" className="bg-blue-500">Save</GlassButton>
  if (how === 'v14') return <button><svg viewBox="0 0 9 9" width="9"><path d="M1 1" transform="rotate(0 1 1)" /></svg>Save</button>
  if (how === 'v15') return <button><style href="mine" precedence="default">{'.zz{color:red}'}</style>Save</button>
  if (how === 'v16') return <button><Eff />Save</button>
  if (how === 'v17') return <button>{[1, 2].map((i) => <i key={i} />)}Save</button>
  if (how === 'v18') return <button><span style={{ minWidth: 4 }}>a</span>Save</button>
  if (how === 'v13') return <GlassButton type="submit" disabled={pending}>{pending && <GlassSpinner size="sm" label="Saving" />}Save</GlassButton>
  return <><GlassFormSubmit>Go</GlassFormSubmit>{String(pending)}</>
}
const NB = ({ how }: { how: string }) => {
  const { pending } = useFormStatus(); (W.log ??= []).push([how, pending, Math.round(performance.now())])
  const words = pending ? 'Saving' : 'Save'
  if (how === 'native') return <button disabled={pending}>{words}</button>
  if (how === 'native-ref') return <button ref={() => {}} disabled={pending}>{words}</button>
  if (how === 'kit-words') return <GlassButton type="submit">{words}</GlassButton>
  if (how === 'kit-disabled') return <GlassButton type="submit" disabled={pending}>Save</GlassButton>
  if (how === 'kit-busy') return <GlassButton type="submit" aria-busy={pending}>Save</GlassButton>
  if (how === 'kit-both') return <GlassButton type="submit" disabled={pending}>{words}</GlassButton>
  if (how === 'native-spinner') return <button>{pending ? <GlassSpinner size="sm" /> : 'Save'}</button>
  return <button data-p={pending}>Save</button>
}
const GF0 = () => { const { pending } = useFormStatus(); (W.log ??= []).push(['gf', pending, Math.round(performance.now())]); return <GlassFormSubmit>{pending ? 'Wait' : 'Go'}</GlassFormSubmit> }
const GF = () => <GlassFormSubmit>Go</GlassFormSubmit>
export function One() { const h = new URLSearchParams(location.search).get('at')!; const act = async () => { await wait(900) }; return <form action={act}>{!h.endsWith('x') && <NB how="native" />}{h === 'input' && <GlassInput name="a" defaultValue="x" />}{h === 'inputc' && <GlassInput name="a" value="x" onValueChange={() => {}} />}{h === 'select' && <GlassSelect name="a" label="a" options={opts} defaultValue="a" />}{h === 'switch' && <Switch name="a" label="a" checked />}{h === 'num' && <GlassNumberInput name="a" defaultValue={2} />}{h === 'date' && <GlassDatePicker name="a" />}{h === 'combo' && <GlassCombobox name="a" options={opts} />}{h === 'multi' && <GlassMultiSelect name="a" options={opts} />}{h === 'radio' && <RadioGroup name="a" label="r" options={opts} />}{h === 'tags' && <GlassTagsInput name="a" />}{h === 'rate' && <GlassRating name="a" />}{h === 'color' && <GlassColorPicker name="a" />}{h === 'field' && <GlassField name="a"><GlassFieldLabel>a</GlassFieldLabel><GlassInput /></GlassField>}{h === 'area' && <GlassTextarea name="a" />}{h === 'otp' && <GlassOtpInput name="a" length={4} />}{h === 'pass' && <GlassPasswordInput name="a" />}{h === 'phone' && <GlassPhoneInput name="a" />}{h === 'time' && <GlassTimePicker name="a" />}{h === 'list' && <GlassListbox name="a" options={opts} />}{h.startsWith('v') && <V how={h.replace('x', '')} />}{h.startsWith('gf') && <GF />}</form> }
export const hows = ['native', 'native-ref', 'kit-words', 'kit-disabled', 'kit-busy', 'kit-both', 'native-spinner', 'native-still']
export function Busy() { const act = async () => { await wait(900) }; return <div className="flex flex-col items-start gap-3 p-6">{hows.map((h) => <form key={h} action={act} data-f={h}><NB how={h} /></form>)}</div> }

/** useActionState in the form, so that every field is rendered again as it is sent; the button reads useFormStatus. */
export function Whole() {
  const h = new URLSearchParams(location.search).get('at')!
  const [, act, pending] = useActionState(async () => { await wait(900); return 1 }, 0); (W.log2 ??= []).push(['act', pending, Math.round(performance.now())])
  return <form action={act}><NB how="native" />{h === 'text' && String(pending)}{h === 'tick' && <Tick />}{h === 'once' && <Once p={pending} />}{h === 'i0' && <GlassInput name="a" />}{h === 'i1' && <GlassInput name="a" defaultValue="x" />}{h === 'f1' && <GlassField name="a"><GlassInput defaultValue="x" /></GlassField>}{h === 'f2' && <GlassField name="a"><GlassFieldLabel>l</GlassFieldLabel><GlassInput defaultValue="x" className="w-full" /></GlassField>}{h === 'f3' && <GlassField name="a"><GlassPasswordInput /></GlassField>}{h === 'two' && <><GlassInput name="a" /><GlassInput name="b" /></>}{h === 'late' && <><Eff /><GlassInput name="b" /></>}{h === 'nativeinput' && <input name="a" defaultValue="x" />}{h === 'eff' && <Eff />}<i data-v>{version}</i>{h === 'input' && <GlassInput name="a" defaultValue="x" />}{h === 'inputc' && <GlassInput name="a" value="x" onValueChange={() => {}} />}{h === 'select' && <GlassSelect name="a" label="a" options={opts} defaultValue="a" />}{h === 'switch' && <Switch name="a" label="a" checked />}{h === 'num' && <GlassNumberInput name="a" defaultValue={2} />}{h === 'date' && <GlassDatePicker name="a" />}{h === 'combo' && <GlassCombobox name="a" options={opts} />}{h === 'multi' && <GlassMultiSelect name="a" options={opts} />}{h === 'radio' && <RadioGroup name="a" label="r" options={opts} />}{h === 'tags' && <GlassTagsInput name="a" />}{h === 'rate' && <GlassRating name="a" />}{h === 'color' && <GlassColorPicker name="a" />}{h === 'field' && <GlassField name="a"><GlassFieldLabel>a</GlassFieldLabel><GlassInput /></GlassField>}{h === 'area' && <GlassTextarea name="a" />}{h === 'otp' && <GlassOtpInput name="a" length={4} />}{h === 'pass' && <GlassPasswordInput name="a" />}{h === 'phone' && <GlassPhoneInput name="a" />}{h === 'time' && <GlassTimePicker name="a" />}{h === 'list' && <GlassListbox name="a" options={opts} />}{h === 'check' && <Checkbox name="a" label="a" checked />}{h === 'range' && <RangeSlider name="a" label="a" />}{h === 'rich' && <GlassRichTextEditor name="a" aria-label="a" />}{h === 'cards' && <GlassChoiceCardGroup name="a" aria-label="a"><GlassChoiceCard value="a" title="A" /></GlassChoiceCardGroup>}{h === 'natsel' && <GlassNativeSelect name="a" aria-label="a" options={opts} />}{h === 'button' && <GlassButton>b</GlassButton>}{h === 'tabs' && <GlassTabs name="a" aria-label="a" options={opts} value="a" />}</form>
}

/** Next.js, "Forms with Server Actions", word for word but for the parts: useActionState in the form, a SubmitButton of its own with useFormStatus. */
function SubmitButton() { const { pending } = useFormStatus(); (W.log ??= []).push(['b', pending, Math.round(performance.now())]); return <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white" disabled={pending}>{pending ? 'Signing up…' : 'Sign up'}</GlassButton> }
const createUser = async (_: any, data: FormData) => { await wait(1500); W.calls = (W.calls ?? 0) + 1; return { message: data.get('email') === 'a@b.co' ? 'Please enter another email' : '' } }
export function Signup() {
  const [state, formAction] = useActionState(createUser, { message: '' }), nat = new URLSearchParams(location.search).get('at') === 'native'
  return (
    <form action={formAction} className="flex max-w-80 flex-col gap-4 p-6">
      {nat ? <input name="email" type="email" required placeholder="Email" className="border" /> : <GlassField name="email" invalid={!!state.message}><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required placeholder="Email" className="w-full" /><GlassFieldError>{state.message}</GlassFieldError></GlassField>}
      {nat ? null : <GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput required className="w-full" /></GlassField>}
      <SubmitButton />
    </form>
  )
}
/** Edit a profile: what the server has as `defaultValue`. */
export function ProfileForm() {
  const [state, act] = useActionState(createUser, { message: '' })
  return <form action={act} className="flex max-w-80 flex-col gap-4 p-6"><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="Mina" className="w-full" /></GlassField><SubmitButton /><p>{state.message}</p></form>
}
export function Hint() { return <div className="m-6 grid max-w-xl grid-cols-2 gap-4"><GlassField name="a"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput className="w-full" /><p data-slot="x" className="text-sm">We write once a month, never more, and you can stop it with one press whenever you like.</p></GlassField><GlassField name="b"><GlassFieldLabel>Phone</GlassFieldLabel><GlassInput className="w-full" /></GlassField></div> }
