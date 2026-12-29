import { useEffect, useMemo, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: any) => void (w[n] = [...(w[n] ?? []), v])
const S = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const ICONS = [{ name: 'sun', icon: S('M4 4h16'), group: 'Weather', keywords: ['day'] }, { name: 'cloud-rain', icon: S('M4 9h16'), group: 'Weather' }, { name: 'folder', icon: S('M4 14h16'), group: 'Files' }]
const PLACES = [{ value: 'europe', label: 'Europe', children: [{ value: 'portugal', label: 'Portugal', children: [{ value: 'lisbon', label: 'Lisbon' }, { value: 'porto', label: 'Porto' }] }] }, { value: 'asia', label: 'Asia', children: [{ value: 'japan', label: 'Japan' }] }]
type Doc = { plate: string; country: string; zone: string; font: string; icon: string; place: string[]; amount: string; keys: string; code: string; cover: string }
const DOC: Doc = { plate: 'AB123CD', country: 'FR', zone: 'Europe/Paris', font: 'Georgia', icon: 'folder', place: ['europe', 'portugal', 'porto'], amount: '12.5', keys: 'mod+shift+k', code: '{ "a": 1 }', cover: 'linear-gradient(45deg, red, blue 40%, #0f0)' }
const F = ({ name, label, children }: any) => <GlassField name={name}><GlassFieldLabel>{label}</GlassFieldLabel>{children}<GlassFieldHint>hint of {name}</GlassFieldHint><GlassFieldError /></GlassField>
/** One settings page: what was kept comes later; every field shares one object. */
export const Settings = () => {
  const [d, setD] = useState<Doc | undefined>()
  const set = (k: keyof Doc) => (v: any) => { log('set', [k, v]); setD((x) => ({ ...(x ?? {}), [k]: v }) as Doc) }
  w.load = () => setD(DOC)
  return <GlassForm className="grid w-full max-w-md gap-5" onSubmit={async (v: any) => { log('sent', v); return w.bad }}>
    <F name="plate" label="Plate"><GlassMaskedInput mask="@@-###-@@" uppercase required value={d?.plate} onValueChange={set('plate')} className="w-full" /></F>
    <F name="country" label="Country"><GlassCountryPicker required value={d?.country} onValueChange={set('country')} className="w-full" /></F>
    <F name="zone" label="Zone"><GlassTimeZonePicker required value={d?.zone} onValueChange={set('zone')} className="w-full" /></F>
    <F name="font" label="Font"><GlassFontPicker required value={d?.font} onValueChange={set('font')} className="w-full" /></F>
    <F name="icon" label="Icon"><GlassIconPicker required icons={ICONS} value={d?.icon} onValueChange={set('icon')} /></F>
    <F name="place" label="Place"><GlassCascader required options={PLACES} value={d?.place} onValueChange={set('place')} className="w-full" /></F>
    <F name="keys" label="Keys"><GlassShortcutRecorder required value={d?.keys} onValueChange={set('keys')} className="w-full" /></F>
    <F name="amount" label="Amount"><GlassNumberKeypad required type="decimal" value={d?.amount} onValueChange={set('amount')} /></F>
    <F name="code" label="Code"><GlassCodeEditor required lang="json" value={d?.code} onValueChange={set('code')} /></F>
    <F name="cover" label="Cover"><GlassGradientPicker value={d?.cover} onValueChange={set('cover')} /></F>
    <GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton>
  </GlassForm>
}
/** The same, kept by the fields. */
export const Own = () => <GlassForm className="grid w-full max-w-md gap-5" onSubmit={async (v: any) => { log('sent', v); return w.bad }}>
    <F name="plate" label="Plate"><GlassMaskedInput mask="@@-###-@@" uppercase defaultValue={DOC.plate} className="w-full" /></F>
    <F name="country" label="Country"><GlassCountryPicker defaultValue="FR" className="w-full" /></F>
    <F name="zone" label="Zone"><GlassTimeZonePicker defaultValue="Europe/Paris" className="w-full" /></F>
    <F name="font" label="Font"><GlassFontPicker defaultValue="Georgia" className="w-full" /></F>
    <F name="icon" label="Icon"><GlassIconPicker icons={ICONS} defaultValue="folder" /></F>
    <F name="place" label="Place"><GlassCascader options={PLACES} defaultValue={DOC.place} className="w-full" /></F>
    <F name="keys" label="Keys"><GlassShortcutRecorder defaultValue="mod+j" className="w-full" /></F>
    <F name="amount" label="Amount"><GlassNumberKeypad type="decimal" defaultValue="12.5" /></F>
    <F name="code" label="Code"><GlassCodeEditor lang="json" defaultValue="{}" /></F>
    <F name="cover" label="Cover"><GlassGradientPicker defaultValue={DOC.cover} /></F>
    <GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton>
  </GlassForm>
export const Kiosk = () => { const [pay, setPay] = useState<any>(); return <div className="grid w-[640px] gap-4">
  <GlassForm onSubmit={(v: any) => { log('sent', v) }} className="grid gap-3"><GlassInput aria-label="Name" name="name" inputMode="none" /><GlassMaskedInput name="plate" aria-label="Plate" mask="@@-###" uppercase inputMode="none" /><GlassCardInput onValueChange={setPay} inputMode="none" className="w-full" /><GlassCountryPicker name="country" aria-label="Country" inputMode="none" /><GlassTextarea name="note" aria-label="Note" /><GlassPhoneInput name="phone" aria-label="Phone" defaultCountry="US" /><GlassCodeEditor name="code" lang="ts" rows={2} /><GlassShortcutRecorder aria-label="Short" /></GlassForm>
  <GlassVirtualKeyboard extra={['@', '.com']} /><output>{JSON.stringify(pay)}</output></div> }
export const Pin = () => { const [pin, setPin] = useState(''); const [bad, setBad] = useState(false)
  return <><GlassOtpInput aria-label="PIN" length={4} mask value={pin} invalid={bad} onValueChange={(v) => { setBad(false); setPin(v) }} /><GlassNumberKeypad value={pin} onValueChange={(v) => { log('pin', v); setPin(v) }} maxLength={4} onComplete={async (v) => { log('done', v); await new Promise((r) => setTimeout(r, 150)); setBad(true); setPin('') }} /></> }
export const Keys = () => { const [keys, setKeys] = useState('mod+k'); useShortcut(keys, () => log('ran', keys)); return <GlassShortcutRecorder aria-label="Open search" value={keys} onValueChange={setKeys} /> }
export const Langs = () => { useEffect(() => () => {}, []); return <div className="flex gap-3"><GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR']} onValueChange={(l) => { log('lang', l); document.documentElement.lang = l }} /><GlassLanguageSwitcher variant="plain" languages={['en', 'de', 'ka', 'pt-BR']} onValueChange={(l) => { document.documentElement.lang = l }} /></div> }
export const Pop = () => { const [t, setT] = useState<number | null>(null); return <form onSubmit={(e) => { e.preventDefault(); log('sent', 1) }}><GlassPopover><GlassPopoverTrigger>Sum</GlassPopoverTrigger><GlassPopoverContent><GlassCalculator defaultValue={12} onResult={(r) => setT(r)} /></GlassPopoverContent></GlassPopover><output>{t}</output></form> }
export const Inline = () => { const [v, set] = useState<string | null>('sun'); return <><GlassIconPicker aria-label="Icon" icons={ICONS.map((x) => ({ ...x }))} value={v} onValueChange={set} /><GlassIconPanel icons={ICONS.map((x) => ({ ...x }))} value={v} onValueChange={set} /></> }
export const Covers = () => { const [n, setN] = useState(0); const [all, setAll] = useState(['linear-gradient(90deg, #ff2d55, #6155f5, #00ff00)', 'radial-gradient(circle, red, blue)']); return <div className="w-80"><button onClick={() => setN(1 - n)}>other</button><GlassGradientPanel aria-label="Cover" value={all[n]} presets={['linear-gradient(red, blue)']} onValueChange={(v) => { log('g', v); setAll(all.map((x, i) => i === n ? v : x)) }} onValueCommit={(v) => log('commit', v)} /><output>{all.join('|')}</output></div> }
