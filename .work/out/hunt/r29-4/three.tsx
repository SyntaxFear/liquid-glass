import { useState } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassNotificationBell, GlassNotificationCenter, useToastNotifications, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
const wait = (ms = 250) => new Promise<void>((r) => setTimeout(r, ms))
const C = [['A10', '10% off'], ['B20', '20% off'], ['C30', '30% off']]
// One code at a time, taken ones on top; a code of another kind asks first, in a dialog
export const Coupons = () => {
  const [used, set] = useState<string | null>(null), [ask, setAsk] = useState<null | ((yes: boolean) => void)>(null), [gone, setGone] = useState<string[]>([]), [de, setDe] = useState(false)
  const list = C.filter(([c]) => !gone.includes(c)).sort((a, b) => +(b[0] === used) - +(a[0] === used))
  return <main className="flex max-w-lg flex-col gap-3 p-4"><button id="de" onClick={() => setDe(!de)}>de</button><output>{used} {gone.join()}</output>{list.map(([code, offer]) => <GlassCoupon key={code} code={code} offer={offer} title={`Code ${code}`} applied={used === code} applyLabel={de ? 'Einlösen' : undefined} locale={de ? 'de' : 'en'} expires="2099-01-31" onApply={async (c) => { if (c === 'C30') { const yes = await new Promise<boolean>((r) => setAsk(() => r)); setAsk(null); if (!yes) return false } else await wait(); set(c); toast({ title: `Took ${c}` }) }} />)}
    <button id="use" onClick={() => setGone([...gone, used!])}>remove used</button><input id="after" />
    <GlassDialog open={!!ask} onOpenChange={(o) => { if (!o) ask?.(false) }}><GlassDialogContent><GlassDialogTitle>Members only. Go on?</GlassDialogTitle><GlassDialogClose onClick={() => ask?.(true)}>Yes</GlassDialogClose></GlassDialogContent></GlassDialog><GlassToaster /></main>
}
const N = ['Ana', 'Ben', 'Cleo', 'Dan', 'Eva', 'Fin']
export const Deck = () => {
  const [people, set] = useState(N.slice(0, 4)), [at, setAt] = useState(0), [said, say] = useState<string[]>([]), [mode, setMode] = useState('keep')
  return <main className="max-w-md p-4"><GlassTabs aria-label="Mode" value={mode} onValueChange={setMode} options={[{ value: 'keep', label: 'Keep' }, { value: 'drop', label: 'Drop' }, { value: 'more', label: 'More' }]} /><output>{at} {people.join()} | {said.join()}</output>
    <GlassCardStack aria-label="People" value={at} onValueChange={(i) => { if (mode === 'drop') { set(people.filter((_, k) => k !== at)); setAt(0) } else { setAt(i); if (mode === 'more' && i >= people.length - 2) set(N) } }}>
      {people.map((n) => <article key={n} className="flex min-h-56 flex-col gap-2"><h3>{n}</h3><GlassForm onSubmit={async () => { await wait(150); say((s) => [...s, `note ${n}`]) }}><GlassField name="t"><GlassFieldLabel>Note</GlassFieldLabel><GlassInput required aria-label={`To ${n}`} /><GlassFieldError match="valueMissing">Write.</GlassFieldError></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>
        <GlassSelect aria-label={`Day ${n}`} options={[{ value: 'm', label: 'Monday' }, { value: 't', label: 'Tuesday' }]} />
        <GlassDialog><GlassDialogTrigger>Remove</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Remove {n}?</GlassDialogTitle><GlassDialogClose variant="destructive" onClick={() => set((all) => all.filter((x) => x !== n))}>Yes</GlassDialogClose></GlassDialogContent></GlassDialog></article>)}
    </GlassCardStack><input id="after" /><div style={{ height: 900 }} /></main>
}
const H = 36e5, NEWS: GlassNotification[] = [['1', 'Mail', 'Ines'], ['2', 'Mail', 'Hollis'], ['3', 'Calendar', 'Review'], ['4', 'Web', 'Preview']].map(([id, group, title], i) => ({ id, group, title, time: Date.now() - (i + 1) * H }))
export const News = () => {
  const [all, set] = useState<readonly GlassNotification[]>(NEWS), [only, setOnly] = useState('all'), [reply, setReply] = useState<string | null>(null), [page, setPage] = useState('home'), [undo, setUndo] = useState<readonly GlassNotification[] | null>(null)
  const seen = (only === 'unread' ? all.filter((n) => !n.read) : all).map((n) => ({ ...n, onSelect: () => setPage(n.id), actions: n.id === '3' ? <GlassSoftButton size="sm" onClick={() => setReply(n.id)}>Join</GlassSoftButton> : undefined }))
  const change = (next: readonly GlassNotification[]) => { const shown = new Set(seen.map((n) => n.id)), by = new Map(next.map((n) => [n.id, n])); if (next.length < seen.length) { setUndo(all); toast({ title: 'Cleared' }) } set(all.flatMap((n) => (!shown.has(n.id) ? [n] : by.has(n.id) ? [{ ...n, read: by.get(n.id)!.read }] : []))) }
  return <><GlassNavbar><GlassNavbarBrand href="#x">Team</GlassNavbarBrand><GlassNavbarActions><GlassNotificationBell variant="plain" items={seen} onItemsChange={change} /></GlassNavbarActions></GlassNavbar><main className="flex max-w-md flex-col gap-3 p-4"><GlassTabs aria-label="Show" value={only} onValueChange={setOnly} options={[{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread' }]} /><output>{page} {all.map((n) => n.id + (n.read ? 'r' : '')).join()}</output><button id="undo" onClick={() => undo && set(undo)}>undo</button><button id="new" onClick={() => set([{ id: 'n' + Date.now(), group: 'Mail', title: 'New one', time: Date.now() }, ...all])}>new</button>
    <GlassNotificationCenter items={seen} onItemsChange={change} className="w-full" /><input id="after" /><GlassDialog open={!!reply} onOpenChange={(o) => !o && setReply(null)}><GlassDialogContent><GlassDialogTitle>Join the review?</GlassDialogTitle><GlassDialogClose>Yes</GlassDialogClose></GlassDialogContent></GlassDialog></main><GlassToaster /></>
}
export const Toasts = () => { const [news, set] = useToastNotifications(); return <main className="p-4"><button id="go" onClick={() => toast.promise(wait(500), { loading: 'Saving', success: 'Saved', error: 'No' })}>save</button><button id="t" onClick={() => toast({ title: 'Hello' })}>hello</button><output>{news.map((n) => `${n.title}${n.read ? 'r' : ''}`).join()}</output><GlassNotificationBell items={news} onItemsChange={set} /><GlassToaster /></main> }
