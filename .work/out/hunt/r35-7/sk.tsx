import { useState } from 'react'
import * as S from './slot'
import { GlassThemeSwitcher, GlassThemeScript } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const w = (typeof window === 'undefined' ? {} : window) as any
export const Gau = S.Gau, Clo = S.Clo, Sign = S.Sign, Coun = S.Coun, Key = S.Key, Down = S.Down
export const Theme = () => <main className="p-8 grid gap-4 justify-items-start text-xs leading-none"><GlassThemeSwitcher id="a" onValueChange={(v) => (w.log ??= []).push(v)} /><GlassThemeSwitcher id="b" compact /><GlassThemeSwitcher id="c" showLabel variant="plain" /></main>
export const ThemeOwn = () => { const [v, set] = useState<string | undefined>(typeof window === 'undefined' ? undefined : 'dark'); return <main className="p-8"><GlassThemeSwitcher id="a" value={v} onValueChange={set} /><GlassThemeSwitcher id="b" compact value={v} onValueChange={set} /><p id="v">{'x'}</p></main> }
export const Rows = () => <main className="p-4"><ul className="grid gap-2 text-xs leading-none">{['Route.pdf', 'Tickets.pdf', 'A very long file name of the trip to the sea in the summer of next year.pdf'].map((n) => <li key={n} className="flex min-w-0 items-center justify-between gap-3"><span className="min-w-0 truncate">{n}</span><GlassDownloadButton iconOnly size="sm" label={`Download ${n}`} onDownload={({ progress }) => { (w.log ??= []).push(n); progress(0.3); return new Promise(() => {}) }} /></li>)}</ul></main>
export const Fields = () => <main className="p-4"><form className="grid grid-cols-2 gap-3 text-center text-xs leading-none uppercase"><GlassField name="a"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker className="w-full" defaultValue="FR" /></GlassField><GlassField name="b"><GlassFieldLabel>To</GlassFieldLabel><GlassCountryPicker className="w-full" suggested={['GE']} onValueChange={(v) => (w.log ??= []).push(v)} /></GlassField></form></main>
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
export const Stick = () => <main className="p-2"><form className="flex h-[500px] flex-col gap-4 overflow-y-auto text-center text-xs leading-none font-bold uppercase" onSubmit={(e) => { e.preventDefault(); (w.log ??= []).push('sent') }}><GlassInput aria-label="Name" name="n" inputMode="none" />{Array.from({ length: 30 }, (_, i) => <p key={i}>Line {i} of the page</p>)}<div className="sticky bottom-0"><GlassVirtualKeyboard extra={['@', '.com']} /></div></form></main>
export const One = () => <main className="p-4"><form onSubmit={(e) => { e.preventDefault(); (w.log ??= []).push('sent') }}><GlassInput aria-label="Name" name="n" inputMode="none" /><GlassVirtualKeyboard labels={{ space: 'boşluk', enter: 'Abschicken' }} /></form></main>
export const Busy = () => <main className="p-4"><GlassSignInButtons onSignIn={(v) => { (w.log ??= []).push(v); return new Promise((_, no) => setTimeout(() => no(new Error('x')), 500)) }} errorLabel={<>No. <a href="#h" onClick={(e) => { e.preventDefault(); (w.log ??= []).push('help') }}>Get help</a></>}><GlassSignInButton value="a">Email</GlassSignInButton><GlassSignInButton value="b">Key</GlassSignInButton></GlassSignInButtons></main>
