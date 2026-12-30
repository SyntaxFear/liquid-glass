import { useState } from 'react'
import { GlassCookieConsent, useCookieConsent, type GlassCookieChoice } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => (w[n] ??= []).push(v)
const CATS = [{ id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' }]
function Page1({ version, days, className, align, cats = CATS, own }: any) {
  const { choice, ask, forget } = useCookieConsent({ version })
  const [mine, set] = useState<GlassCookieChoice | null>(null)
  return <><a href="#first">First</a><GlassCookieConsent policy={<a href="/privacy">Read more</a>} categories={cats} version={version} days={days} className={className} align={align} {...(own ? { choice: mine } : {})} onConsent={(c) => (log('said', c), set(c))} />{choice?.statistics && <p>STATS</p>}<p id="choice">{JSON.stringify(choice)}</p><GlassButton onClick={ask}>Cookies</GlassButton><button type="button" onClick={forget}>Forget</button><div className="h-[1200px]" /></>
}
export const Cookies = () => <Page1 />
export const V2 = () => <Page1 version={2} days={30} align="end" />
export const NewCat = () => <Page1 cats={[...CATS, { id: 'ads', label: 'Ads' }]} align="center" />
export const OnlyNeeded = () => <Page1 cats={CATS.slice(0, 1)} />
export const Own = () => <Page1 own />
export const Wide = () => <Page1 className="w-96" />
export const Wide2 = () => <Page1 className="max-w-md" />
export const Wide3 = () => <Page1 className="w-[30rem]" align="end" />

export const Plate = () => <GlassForm onSubmit={(d: any) => { log('sent', JSON.stringify(d instanceof FormData ? Object.fromEntries(d) : d)) }}>
  <GlassField name="plate"><GlassFieldLabel>Number plate</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" onValueChange={(v, d) => log('v', [v, d.text, d.complete])} /><GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError><GlassFieldError match="customError">A plate looks like AB-123-CD.</GlassFieldError></GlassField>
  <GlassFormSubmit>Save</GlassFormSubmit></GlassForm>
const M = (props: any) => <GlassMaskedInput aria-label={props.id} onValueChange={(v, d) => log('m-' + props.id, [v, d.text, d.complete])} {...props} />
export const Masks = () => <form className="grid w-80 gap-3" id="f">
  <M id="year" mask="20##" name="year" /><M id="zip" mask={['#####', '#####-####']} name="zip" defaultValue="94103" /><M id="serial" mask="SN-####-####" name="serial" literals defaultValue="2026" /><M id="month" mask="##/####" placeholder="MM/YYYY" name="month" /><M id="dev" mask="hh:hh:hh" tokens={{ h: /[0-9a-f]/i }} uppercase name="dev" /><M id="esc" mask={'\\#-##'} name="esc" literals /><M id="any" mask="**-**" name="any" size="lg" start={<span>S</span>} end={<span>E</span>} /><M id="ro" mask="##" readOnly defaultValue="12" name="ro" /><M id="off" mask="##" disabled defaultValue="12" name="off" /><M id="phone" mask={['+1 ###', '+44 ####']} literals name="phone" /><M id="inc" mask="###" incompleteLabel="Nicht ganz." name="inc" size="sm" />
  <p id="mt">{maskText('@@-###-@@', 'AB123CD')}</p><button type="reset">Reset</button></form>

const APPS = [{ value: 'mail', label: 'Mail', icon: <svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z" /></svg>, color: '#1e6ef4', href: '#mail-home' }, { value: 'docs', label: 'Docs', icon: <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Crect width='10' height='10' fill='red'/%3E%3C/svg%3E" alt="" />, href: '#docs-home' }, { value: 'cal', label: 'Calendar of everybody in the house and beside it too' }, { value: 'off', label: 'Off', disabled: true }, { value: 'blank', label: 'Blank', href: '#blank', target: '_blank' }]
export const Apps = () => <div className="pt-4"><GlassAppSwitcher id="sw" data-x="1" value="mail" apps={APPS} onValueChange={(v) => log('app', v)} onOpenChange={(o) => log('opened', o)}><GlassSoftButton>All apps</GlassSoftButton></GlassAppSwitcher></div>
export const AppsOwn = () => <div className="pt-4"><GlassAppSwitcher defaultValue="docs" columns={4} size="lg" label="Programme" icon={<b>X</b>} apps={APPS.map(({ href, ...a }) => a)} onValueChange={(v) => log('app', v)} /></div>
export const AppsMany = () => <GlassAppSwitcher defaultOpen defaultValue="a33" apps={Array.from({ length: 40 }, (_, i) => ({ value: 'a' + i, label: 'App ' + i }))} />
export const AppsNone = () => <GlassAppSwitcher defaultOpen apps={[]} empty="Leer" size="sm" />
