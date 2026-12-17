import { useState } from 'react'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { Field, FieldLabel } from '@ui-sdk/react/field'
const W: any = window; W.log = []; const log = (...a: any[]) => { W.log.push(a.map((x) => typeof x === 'string' ? x : JSON.stringify(x)).join(' ')) }
const F = ({ children, id = 'f' }: any) => <form id={id} noValidate={false} onSubmit={(e) => { e.preventDefault(); log('SUBMIT', [...new FormData(e.currentTarget)].map((x) => x.join('='))) }} onInvalid={(e: any) => log('invalid', e.target.name || e.target.tagName, e.target.validationMessage)}>{children}<button id="send">Send</button><button type="reset" id="reset">Reset</button></form>
const stages = 'p-10 grid gap-6 max-w-xl'
export function Tags() { const [tags, setTags] = useState(['harbour', 'night']); return <div className={stages}>
  <F><GlassField name="tags"><GlassFieldLabel>Tags</GlassFieldLabel><GlassTagsInput value={tags} onValueChange={(v) => { log('v', v); setTags(v) }} placeholder="Add a tag" className="w-full" /></GlassField></F>
  <form id="g" onSubmit={(e) => { e.preventDefault(); log('SUBMIT2', [...new FormData(e.currentTarget)].map((x) => x.join('='))) }}><GlassField name="mails"><GlassFieldLabel>Mails</GlassFieldLabel><GlassTagsInput required max={3} maxLabel={(m) => 'Only ' + m} validate={(t) => t.includes('@') ? null : 'No address'} inputMode="email" size="lg" onBlur={() => log('blur')} /><GlassFieldError match="customError">Not a mail</GlassFieldError><GlassFieldError match="valueMissing">None yet</GlassFieldError></GlassField><button id="send2">Send 2</button></form>
  <GlassTagsInput aria-label="Sug" suggestions={['Lisbon', 'Lima', 'Oslo']} size="sm" onValueChange={(v) => log('sug', v)} />
  <GlassTagsInput aria-label="Ro" readOnly defaultValue={['one', 'two']} /><GlassTagsInput aria-label="Dis" disabled defaultValue={['x']} /></div> }
const opts = [{ value: 'bookings', label: 'Bookings' }, { value: 'guides', label: 'Guides' }, { value: 'support', label: 'Support' }, { value: 'money', label: 'Money', disabled: true }]
export function Multi() { const [t, set] = useState<string[]>(['guides']); return <div className={stages}>
  <F><GlassField name="teams"><GlassFieldLabel>Share with</GlassFieldLabel><GlassMultiSelect options={opts} value={t} onValueChange={(v) => { log('v', v); set(v) }} placeholder="Add teams" selectAll selectAllLabel="All of them" className="w-full" /></GlassField></F>
  <GlassMultiSelect aria-label="Max" options={opts} max={1} maxLabel={(m) => 'Stop at ' + m} onValueChange={(v) => log('max', v)} size="lg" /><GlassMultiSelect aria-label="Sum" options={opts} summary defaultValue={['guides', 'support']} size="sm" /><GlassMultiSelect aria-label="Fn" options={opts} summary={(n) => n + ' teams'} defaultValue={['guides']} />
  <GlassMultiSelect aria-label="Load" loadOptions={async (q, s) => { await new Promise((r) => setTimeout(r, 300)); if (q === 'x') throw new Error('x'); return opts.filter((o) => o.label.toLowerCase().includes(q.toLowerCase())) }} errorLabel="Broken" retryLabel="Again" loadingLabel="Wait" empty="Nada" onValueChange={(v) => log('load', v)} />
  <GlassMultiSelect aria-label="Ro" options={opts} readOnly defaultValue={['guides']} /></div> }
export function Phone() { const [v, set] = useState(''); return <div className={stages}>
  <F><GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput defaultCountry="GE" required className="w-full" onValueChange={(v, d) => log(v, d)} onCountryChange={(c) => log('C', c)} /><GlassFieldError match="valueMissing">Enter your phone number.</GlassFieldError><GlassFieldError match="customError">That number is not complete.</GlassFieldError></GlassField></F>
  <GlassPhoneInput aria-label="Ctl" value={v} onValueChange={(v) => { log('ctl', v); set(v) }} countries={['DE', 'FR', 'IT']} searchLabel="Suche" countryLabel="Land" empty="Nichts" size="lg" /><button id="set" onClick={() => set('+393331234567')}>set</button><button id="none" onClick={() => set('')}>none</button>
  <GlassPhoneInput aria-label="Def" defaultValue="+14155552671" size="sm" locale="de" /><GlassPhoneInput aria-label="Ro" defaultValue="+995555123456" readOnly /></div> }
export function Pass() { return <div className={stages}>
  <F><GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput required className="w-full" onVisibleChange={(v: any, d: any) => log('vis', v, d?.reason)} /><GlassFieldError match="valueMissing">Enter your password.</GlassFieldError></GlassField></F>
  <form id="g" onSubmit={(e) => { e.preventDefault(); log('S2') }}><GlassField name="new"><GlassFieldLabel>New</GlassFieldLabel><GlassPasswordInput strength strengthLabels={['A', 'B', 'C', 'D']} strengthLabel="Power" rules={[{ label: 'Ten long', test: (p) => p.length >= 10 }, { label: 'A digit', test: /\d/ }]} metLabel="ok" unmetLabel="no" toggleLabel="See" /></GlassField><button id="send2">s2</button></form>
  <GlassPasswordInput aria-label="Sc" strength score={() => 4} size="sm" defaultVisible defaultValue="abc" /><GlassPasswordInput aria-label="Ro" readOnly defaultValue="secret" size="lg" /></div> }
export function Otp() { const [a, setA] = useState<'right' | 'wrong' | null>(null); const [n, sn] = useState(0); return <div className={stages}>
  <GlassOtpInput aria-label="Code from the message" groups={[3, 3]} onValueChange={(v: any) => { log('v', v); setA(null) }} onComplete={async (c) => { log('done', c); await new Promise((r) => setTimeout(r, 200)); setA(c === '123456' ? 'right' : 'wrong') }} success={a === 'right'} invalid={a === 'wrong'} />
  <GlassOtpInput aria-label="Pin" length={4} mask size="sm" autoComplete="off" /><GlassOtpInput aria-label="Let" length={5} pattern="alphanumeric" size="lg" defaultValue="AB" onValueChange={(v: any) => log('let', v)} /><GlassOtpInput aria-label="Hex" length={4} pattern={/[0-9a-f]/} />
  <F><GlassField name="code"><GlassFieldLabel>Code</GlassFieldLabel><GlassOtpInput required /><GlassFieldError match="valueMissing">Give it</GlassFieldError><GlassFieldError match="tooShort">Not whole</GlassFieldError></GlassField></F></div> }
export function Num() { return <div className={stages}>
  <F><GlassField name="guests"><GlassFieldLabel>Guests</GlassFieldLabel><GlassNumberInput defaultValue={2} min={1} max={12} onValueChange={(v: any, d: any) => log(v, d?.reason)} onValueCommit={(v: any) => log('commit', v)} /></GlassField></F>
  <GlassNumberInput aria-label="Eur" defaultValue={1234.5} step={0.5} format={{ style: 'currency', currency: 'EUR' }} name="eur" layout="stacked" size="lg" incrementLabel="More" decrementLabel="Less" /><GlassNumberInput aria-label="Pct" defaultValue={0.15} step={0.01} min={0} max={1} format={{ style: 'percent' }} size="sm" onValueChange={(v) => log('pct', v)} /><GlassNumberInput aria-label="Kg" defaultValue={12} format={{ style: 'unit', unit: 'kilogram' }} locale="de" /><GlassNumberInput aria-label="Empty" placeholder="How many" required /></div> }
export function Area() { return <div className={stages}>
  <F><Field name="note"><FieldLabel>Note for the driver</FieldLabel><GlassTextarea required rows={3} maxRows={8} /><GlassInputError match="valueMissing">Write a note first.</GlassInputError></Field></F>
  <GlassTextarea aria-label="Msg" rows={1} maxRows={3} submitShortcut="enter" onSubmit={(v: any) => log('sub', v)} /><GlassTextarea aria-label="Mod" rows={1} size="sm" submitShortcut="mod+enter" onSubmit={(v: any) => log('mod', v)} /><GlassTextarea aria-label="L1" rows={1} size="lg" /></div> }
