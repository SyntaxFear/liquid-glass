import { memo, startTransition, Suspense, use, useDeferredValue, useEffect, useState, type ReactNode } from 'react'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
const w = () => window as any
const say = (k: string, v: unknown) => void ((w().told ??= {})[k] ??= []).push(v)
const Burn = memo(function Burn({ v }: { v: unknown }) {
  const end = performance.now() + 15
  while (performance.now() < end);
  return <i hidden>{JSON.stringify(v)}</i>
})
function useLate<T>(first: T, how: string, k: string) {
  const [v, set] = useState(first)
  const d = useDeferredValue(v)
  const shown = how === 'defer' ? d : v
  useEffect(() => void ((w().is ??= {})[k] = shown))
  return [shown, (n: T) => (say(k, n), how === 'frame' ? requestAnimationFrame(() => set(n)) : how === 'trans' ? startTransition(() => set(n)) : how === 'data' ? setTimeout(() => set(n), 120) : set(n))] as const
}
const L = ({ id, children }: { id: string; children: ReactNode }) => <div data-l={id} className="mb-6">{children}</div>
const ROWS = ['A', 'B', 'C'].map((label) => ({ label, seats: [1, 2, 3, 4, 5].map((n) => label + n) }))
const Seat = ({ how }: { how: string }) => {
  const [v, set] = useLate<string[]>([], how, 'seat')
  return <><GlassSeatPicker aria-label="Seats" rows={ROWS.map((r) => ({ ...r }))} taken={['A3']} max={4} value={v} onValueChange={set} /><Burn v={v} /></>
}
const SPACES = ['Acme', 'Beta', 'Gamma', 'Delta'].map((name) => ({ value: name.toLowerCase(), name }))
const Work = ({ how }: { how: string }) => {
  const [v, set] = useLate('acme', how, 'work')
  return <><GlassWorkspaceSwitcher workspaces={SPACES} value={v} onValueChange={set} /><Burn v={v} /></>
}
export const WorkSlow = () => (
  <GlassWorkspaceSwitcher workspaces={SPACES} onValueChange={(v) => (say('work', v), new Promise<void>((yes, no) => setTimeout(v === 'gamma' ? no : yes, v === 'beta' ? 900 : 300)).catch(() => { throw new Error('no') }))} />
)
const User = ({ how }: { how: string }) => {
  const [v, set] = useLate('ann', how, 'user')
  const all = ['ann', 'bob', 'cid'].map((value) => ({ value, name: value.toUpperCase(), email: value + '@x.io' }))
  return <><GlassUserMenu user={all.find((a) => a.value === v)} details align="start"><GlassUserMenuAccounts accounts={all} value={v} onValueChange={set} /><GlassMenuItem onSelect={() => say('user', 'out')}>Sign out</GlassMenuItem></GlassUserMenu><Burn v={v} /></>
}
const Like = ({ how }: { how: string }) => {
  const [v, set] = useLate(false, how, 'like')
  return <><GlassLikeButton pressed={v} count={41 + (v ? 1 : 0)} onPressedChange={(n: boolean) => set(n)} /><Burn v={v} /></>
}
const Mask = ({ how }: { how: string }) => {
  const [v, set] = useLate('', how, 'mask')
  return <><GlassMaskedInput aria-label="Phone" mask="(###) ###-####" value={v} onValueChange={set} /><Burn v={v} /></>
}
const Card = ({ how }: { how: string }) => {
  const [v, set] = useLate({ number: '', expiry: '', cvc: '' }, how, 'card')
  return <><GlassCardInput value={v} onValueChange={(n) => set(n)} /><Burn v={v} /></>
}
const Wheel = ({ how }: { how: string }) => {
  const [v, set] = useLate(10, how, 'wheel')
  return <><GlassWheelPicker aria-label="Num" options={Array.from({ length: 40 }, (_, i) => i)} value={v} onValueChange={set} /><Burn v={v} /></>
}
const Dur = ({ how }: { how: string }) => {
  const [v, set] = useLate<number | null>(5400000, how, 'dur')
  return <><GlassDurationPicker aria-label="Dur" value={v} min={600000} max={36000000} onValueChange={set} /><Burn v={v} /></>
}
const glyph = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="6" /></svg>
const Radial = ({ how }: { how: string }) => {
  const [v, set] = useLate(false, how, 'radial')
  return <><GlassRadialMenu label="Add" open={v} onOpenChange={set} items={['Photo', 'File', 'Note'].map((label) => ({ label, icon: glyph, onSelect: () => say('did', label) }))} /><Burn v={v} /></>
}
const All = ({ how }: { how: string }) => (
  <div className="grid grid-cols-2 gap-x-10">
    <L id="seat"><Seat how={how} /></L><L id="work"><Work how={how} /></L><L id="user"><User how={how} /></L><L id="like"><Like how={how} /></L><L id="mask"><Mask how={how} /></L>
    <L id="wheel"><Wheel how={how} /></L><L id="dur"><Dur how={how} /></L><L id="radial"><div className="p-24"><Radial how={how} /></div></L><div className="col-span-2"><L id="card"><Card how={how} /></L></div>
  </div>
)
export const Now = () => <All how="now" />
export const Frame = () => <All how="frame" />
export const Trans = () => <All how="trans" />
export const Defer = () => <All how="defer" />
export const Data = () => <All how="data" />
let wait: Promise<void> | undefined
const Waits = ({ children }: { children: ReactNode }) => { use((wait ??= new Promise((r) => setTimeout(r, 700)))); return children }
export const Susp = () => <Suspense fallback={<p>…</p>}><Waits><All how="now" /></Waits></Suspense>
export const Res = () => {
  const [kind, set] = useState<any>('pending')
  useEffect(() => void (w().kind = set), [])
  return <GlassResultPage kind={kind} title={{ pending: 'Paying…', done: 'Paid', error: 'Not paid', warning: 'Hm' }[kind as string]} actions={kind === 'pending' ? undefined : <><GlassResultPageAction onClick={() => (say('res', 'go'), set('pending'), setTimeout(() => set('done'), 60))}>Again</GlassResultPageAction><GlassResultPageAction variant="quiet">Home</GlassResultPageAction></>}>Words for {kind}</GlassResultPage>
}
