import { useEffect, useState, type ReactNode } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarActions, GlassNavbarAction } from '@/components/liquid-glass/glass-navbar'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { createToaster, GlassToaster, GlassToast, GlassToastTitle, GlassToastDescription, GlassToastAction, GlassToastClose } from '@/components/liquid-glass/glass-toast'

const Dot = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="8" cy="8" r="6" /></svg>
const W = ['Day', 'Week', 'Month'].map((x) => ({ value: x, label: x as ReactNode }))
const I = W.map((o) => ({ value: o.value, label: '', icon: <Dot />, 'aria-label': o.value }))
const B = W.map((o) => ({ ...o, icon: <Dot /> }))
const LONG = ['Overview', 'Integrations', 'Notifications', 'Billing'].map((x) => ({ value: x, label: x as ReactNode }))
function T({ id, options = W, ...r }: any) { const [v, s] = useState(options[0]?.value ?? null); return <GlassTabs aria-label={id} options={options} value={v} onValueChange={s} {...r} /> }
const Mark = ({ children, on = true }: any) => <span className="relative">{children}{on && <span data-mark className="absolute -top-1 -right-2 size-2 rounded-full bg-red-500" />}</span>
export function Tabs() {
  const rtl = new URLSearchParams(location.search).get('at') === 'rtl'
  return <div dir={rtl ? 'rtl' : 'ltr'} className="flex flex-col items-start gap-3 bg-stage p-4">
    {(['sm', 'md', 'lg'] as const).map((s) => <div key={s} className="flex gap-3"><T id={'icon-' + s} size={s} options={I} /><T id={'both-' + s} size={s} options={B} /><T id={'word-' + s} size={s} /></div>)}
    <div className="flex gap-3"><T id="vert" orientation="vertical" /><T id="vert-icon" orientation="vertical" options={I} /><T id="vert-both" orientation="vertical" options={B} /><T id="vert-w40" orientation="vertical" options={B} className="w-40" /><T id="vert-w20" orientation="vertical" options={LONG} className="w-24" /></div>
    <T id="wfull" className="w-full" /><T id="w60" className="w-60" /><T id="w60-long" options={LONG} className="w-60" />
    <T id="maxw60" options={LONG} className="max-w-60" /><T id="maxw-arb" options={LONG} className="max-w-[15rem]" /><T id="maxw-xs" options={LONG} className="max-w-xs" />
    <T id="spaced" className="tracking-widest uppercase" options={LONG} /><T id="wide-items" className="*:px-6" /><T id="tight-items" className="*:px-2" /><T id="even" className="w-80 *:flex-1" /><T id="lg-text" className="text-lg" />
    <div className="flex w-[360px] items-center justify-between gap-3" data-box="row"><span className="font-semibold">Revenue</span><T id="row" /></div>
    <div className="flex w-[360px] items-center gap-3" data-box="rowlong"><span className="font-semibold">Settings</span><T id="rowlong" options={LONG} /></div>
    <div className="flex w-[360px] items-center gap-3" data-box="rowmin"><span className="font-semibold">Settings</span><T id="rowmin" options={LONG} className="min-w-0" /></div>
    <div className="grid w-[360px] grid-cols-[auto_1fr] items-center gap-3" data-box="grid"><span>Range</span><T id="grid" /></div>
    <div className="grid w-[360px] grid-cols-2 gap-3" data-box="grid2"><T id="g2a" options={LONG} /><T id="g2b" /></div>
    <div className="flex w-[360px] flex-col gap-3" data-box="col"><T id="col" /></div>
    <T id="marked" options={[{ value: 'a', label: <Mark>Inbox</Mark> }, { value: 'b', label: <Mark>Sent</Mark> }]} />
    <T id="counted" options={[{ value: 'a', label: <span className="inline-flex items-center gap-1.5">Inbox <GlassCounter value={12} /></span> }, { value: 'b', label: <span className="inline-flex items-center gap-1.5">Sent <span className="rounded-full bg-black/10 px-1.5 text-[11px]">4</span></span> }]} />
    <T id="status" options={[{ value: 'a', label: <GlassStatusDot tone="green">Online</GlassStatusDot> }, { value: 'b', label: <GlassStatusDot tone="red">Down</GlassStatusDot> }]} />
  </div>
}
export function Changing() {
  const [n, set] = useState(3), [v, sv] = useState<string | null>('Overview')
  return <div className="p-6"><button onClick={() => set(4)}>four</button> <button onClick={() => set(1)}>one</button> <button onClick={() => set(0)}>none</button> <button onClick={() => set(3)}>three</button><div className="mt-4 w-[300px]"><GlassTabs aria-label="ch" options={LONG.slice(0, n)} value={v} onValueChange={sv} /></div></div>
}
function Foot({ id, children, stack }: any) { return <GlassDialog defaultOpen><GlassDialogContent data-foot={id}><GlassDialogTitle>Delete the project?</GlassDialogTitle><GlassDialogDescription>It cannot be brought back.</GlassDialogDescription><GlassDialogFooter stack={stack}>{children}</GlassDialogFooter></GlassDialogContent></GlassDialog> }
const FEET: any = {
  action: <><GlassDialogClose>Cancel</GlassDialogClose><GlassActionButton onAction={async () => {}}>Delete</GlassActionButton></>,
  slide: <GlassSlideToConfirm onConfirm={async () => {}}>Slide to delete</GlassSlideToConfirm>,
  slide2: <><GlassSlideToConfirm onConfirm={async () => {}}>Slide to delete</GlassSlideToConfirm><GlassDialogClose>Cancel</GlassDialogClose></>,
  split: <><GlassDialogClose>Cancel</GlassDialogClose><GlassSplitButton label="Save" actions={[{ value: 'a', label: 'Save' }, { value: 'b', label: 'Save as copy' }]} /></>,
  soft: <><GlassDialogClose>Cancel</GlassDialogClose><GlassSoftButton size="xl" variant="solid">Save</GlassSoftButton></>,
  icon: <><GlassDialogClose>Cancel</GlassDialogClose><GlassButton icon={<Dot />}>Send</GlassButton></>,
  copy: <><GlassDialogClose>Done</GlassDialogClose><GlassCopyButton value="x">Copy link</GlassCopyButton></>,
  input: <><GlassInput aria-label="Name" placeholder="DELETE" /><GlassDialogClose variant="destructive">Delete</GlassDialogClose></>,
  iconin: <><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid"><Dot /> Send it</GlassDialogClose></>,
  sw: <><Switch label="Don't ask again" /><GlassDialogClose>OK</GlassDialogClose></>,
  tabs: <><T id="foot" /><GlassDialogClose>OK</GlassDialogClose></>,
  tall: <><GlassDialogClose className="h-14">Cancel</GlassDialogClose><GlassDialogClose variant="solid" className="h-14">Save</GlassDialogClose></>,
}
export function Footer() { const at = new URLSearchParams(location.search).get('at')!; const [id, s] = at.split('.'); return <Foot id={id} stack={s ? true : undefined}>{FEET[id]}</Foot> }
const toast = createToaster({ duration: Infinity })
const TEXT = 'Can you review the draft before noon? The board meets at two and wants the numbers.'
const KINDS: any = {
  bare: () => <GlassToast><GlassToastTitle /><GlassToastDescription /><GlassToastAction /></GlassToast>,
  div: () => <GlassToast><div><GlassToastTitle /><GlassToastDescription /></div><GlassToastAction /></GlassToast>,
  grow: () => <GlassToast><div className="grow"><GlassToastTitle /><GlassToastDescription /></div><GlassToastAction /></GlassToast>,
  min: () => <GlassToast><div className="min-w-0"><GlassToastTitle /><GlassToastDescription /></div><GlassToastAction /></GlassToast>,
  flex1: () => <GlassToast><div className="min-w-0 flex-1"><GlassToastTitle /><GlassToastDescription /></div><GlassToastAction /></GlassToast>,
  own: () => <GlassToast icon={null}><p>{TEXT}</p><GlassToastClose>Later</GlassToastClose></GlassToast>,
}
export function Toasts() {
  const at = new URLSearchParams(location.search).get('at')!, width = undefined
  useEffect(() => { const t = setTimeout(() => toast.success('Hollis Grant', { id: 'one', description: TEXT, action: { label: 'Reply' } }), 300); return () => clearTimeout(t) }, [])
  return <div className="h-96 p-6"><button onClick={() => { toast('Second one', { description: 'Short', action: { label: 'Undo' } }); toast('Third', {}) }}>more</button><GlassToaster toaster={toast} gather={false}>{at === 'default' ? undefined : (KINDS[at] as any)}</GlassToaster></div>
}
export function Nav() {
  return <div className="min-h-[200vh]"><GlassNavbar><GlassNavbarBrand>Acme</GlassNavbarBrand><T id="nav" size="md" /><GlassNavbarActions><GlassNavbarAction variant="solid">Sign in</GlassNavbarAction></GlassNavbarActions></GlassNavbar><main id="main" className="p-6">Text of the page, a paragraph of it.</main></div>
}
