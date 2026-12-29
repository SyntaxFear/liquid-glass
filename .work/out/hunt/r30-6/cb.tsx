import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const act = () => { const e = document.activeElement; return !e || e === document.body ? 'BODY' : (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 30) }
const data = (f: HTMLFormElement | null) => (f ? Object.fromEntries(new FormData(f)) : null)
const L = (...x: any[]) => void w.log.push(x)

/** A form that is sent from inside the callback; `how` what the callback does. */
function InForm({ children }: { children: (told: (v: any) => void, v: any, how: string) => any }) {
  const form = useRef<HTMLFormElement>(null)
  const [v, set] = useState<any>(undefined)
  const how = new URLSearchParams(location.search).get('d')!.split('/')[2]
  const told = (x: any) => {
    if (how === 'flush') flushSync(() => set(x)); else if (how === 'own' || how === 'send') set(x)
    L('told', x, data(form.current), act())
    if (how !== 'none') form.current!.requestSubmit()
    queueMicrotask(() => L('after', data(form.current)))
  }
  return <main className="p-4"><form ref={form} onSubmit={(e) => { e.preventDefault(); L('sent', data(e.currentTarget)) }}>{children(told, v, how)}<GlassButton type="submit">Save</GlassButton></form></main>
}
const own = (how: string, v: any, first: any) => (how === 'free' ? { defaultValue: first } : { value: v === undefined ? first : v })
export const Month = () => <InForm>{(told, v, how) => <GlassField name="m"><GlassFieldLabel>Month</GlassFieldLabel><GlassMonthPicker today="2026-10-16" {...own(how, v, '2026-08')} onValueChange={told} /></GlassField>}</InForm>
export const Wheel = () => <InForm>{(told, v, how) => <GlassField name="w"><GlassFieldLabel>Size</GlassFieldLabel><GlassWheelPicker options={['S', 'M', 'L', 'XL']} {...own(how, v, 'M')} onValueChange={told} /></GlassField>}</InForm>
const FOUND = [{ value: '1', label: '548 Market Street', address: { line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104', country: 'US' } }]
export const Address = () => <InForm>{(told, v, how) => <GlassAddressInput name="s" {...own(how, v, { country: 'US' })} onValueChange={(a, { option }) => (option ? told(a) : how === 'free' || L('typed', a.line1))} loadOptions={async () => FOUND} />}</InForm>
export const AddressTyped = () => { const form = useRef<HTMLFormElement>(null); return <main className="p-4"><form ref={form} onSubmit={(e) => { e.preventDefault(); L('sent', data(e.currentTarget)) }}><GlassAddressInput name="s" defaultValue={{ country: 'US' }} onValueChange={(a) => { if (a.postalCode.length === 5) { L('told', a.postalCode, data(form.current)); form.current!.requestSubmit() } }} /></form></main> }

/** Closing what it stands in from the callback. */
function Shuts({ children, takes }: { children: (told: (v: any) => void) => any; takes?: boolean }) {
  const [open, setOpen] = useState(false)
  const [there, setThere] = useState(true)
  const told = (v: any) => { L('told', v); if (takes) setThere(false); else setOpen(false) }
  return <main className="p-4"><GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-90"><GlassPopoverTitle>Edit</GlassPopoverTitle><GlassInput aria-label="Before" />{there && children(told)}</GlassPopoverContent></GlassPopover></main>
}
export const ShutMonth = () => <Shuts>{(t) => <GlassMonthPicker aria-label="Month" today="2026-10-16" onValueChange={t} />}</Shuts>
export const ShutWheel = () => <Shuts>{(t) => <GlassWheelPicker aria-label="Size" options={['S', 'M', 'L', 'XL']} onValueChange={t} />}</Shuts>
export const ShutApps = () => <Shuts>{(t) => <GlassAppSwitcher apps={[{ value: 'a', label: 'Anna' }, { value: 'b', label: 'Bert' }]} defaultValue="a" onValueChange={t} />}</Shuts>
export const ShutTheme = () => <Shuts>{(t) => <GlassThemeSwitcher storageKey={null} onValueChange={t} />}</Shuts>
export const ShutStick = () => <Shuts>{(t) => <GlassJoystick aria-label="Stick" onValueChange={(v) => (v.x === 1 ? t(v) : L('other', v))} onHold={() => { w.held = (w.held ?? 0) + 1 }} />}</Shuts>
export const ShutHeat = () => <Shuts>{(t) => <GlassHeatmap aria-label="Heat" rows={['a', 'b']} columns={['x', 'y']} data={[[1, 2], [3, 4]]} onActiveChange={(c) => (c?.column === 1 ? t(c) : L('other', c))} />}</Shuts>
export const ShutLoad = () => <Shuts>{(t) => <GlassDownloadButton onDownload={async () => { await wait(400) }} onDownloaded={() => t('there')} />}</Shuts>
export const ShutOrg = () => <Shuts>{(t) => <GlassOrgChart aria-label="House" items={[{ value: 'a', label: 'Anna', children: [{ value: 'b', label: 'Bert' }] }]} onValueChange={t} />}</Shuts>
export const ShutLyr = () => <Shuts>{(t) => <GlassLyrics lines={[{ time: 0, text: 'One' }, { time: 3, text: 'Two' }]} value={0} onValueChange={t} />}</Shuts>
export const ShutLead = () => <Shuts>{(t) => <GlassLeaderboard items={[{ id: 'a', name: 'Anna', score: 3, onSelect: () => t('a') }]} />}</Shuts>
export const TakeMonth = () => <Shuts takes>{(t) => <GlassMonthPicker aria-label="Month" today="2026-10-16" onValueChange={t} />}</Shuts>
export const TakeBell = () => <Shuts takes>{(t) => <GlassNotificationBell defaultItems={[{ id: '1', title: 'One', onSelect: () => t(1) }]} />}</Shuts>

/** One level deeper: from inside what it opens. */
const Dia = ({ trigger, name }: any) => <GlassDialog><GlassDialogTrigger asChild>{trigger}</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{name}</GlassDialogTitle><GlassInput aria-label="Reply" /><GlassSelect label="Which" options={[{ value: 'One', label: 'One' }, { value: 'Two', label: 'Two' }]} defaultValue="One" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
const NEWS = ['Ana', 'Bo', 'Cem'].map((t, i) => ({ id: String(i), title: t, description: 'Some words', actions: <Dia name={`Answer ${t}`} trigger={<GlassItemAction>Answer</GlassItemAction>} /> }))
export const BellDialog = () => <main className="flex justify-end p-4"><GlassNotificationBell defaultItems={NEWS} onItemsChange={(x) => L('items', x.map((i) => !!i.read).join())} /></main>
export const BellMenu = () => <main className="flex justify-end p-4"><GlassNotificationBell defaultItems={NEWS.map((n) => ({ ...n, actions: <GlassMenu><GlassMenuTrigger asChild><GlassItemAction>Snooze</GlassItemAction></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => L('hour')}>An hour</GlassMenuItem></GlassMenuContent></GlassMenu> }))} /></main>
export const AppsMenu = () => <main className="p-4"><GlassAppSwitcher apps={[{ value: 'a', label: 'Anna' }, { value: 'b', label: 'Bert' }]} defaultValue="a"><Dia name="All of them" trigger={<GlassSoftButton>All apps</GlassSoftButton>} /></GlassAppSwitcher></main>
export const AppsPop = () => <main className="p-4"><GlassAppSwitcher apps={[{ value: 'a', label: 'Anna' }, { value: 'b', label: 'Bert' }]} defaultValue="a"><GlassPopover><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent aria-label="More"><GlassInput aria-label="Find" /></GlassPopoverContent></GlassPopover></GlassAppSwitcher></main>
const many = Array.from({ length: 400 }, (_, i) => ({ id: i, name: `Guest ${i + 1}` }))
export const ListDeep = () => { const [items, set] = useState(many); const [c] = useState(createVirtualListController); w.to = c.scrollTo; return <main className="p-4"><GlassVirtualList aria-label="Guests" controller={c} items={items} itemKey={(g) => g.id} className="h-80 max-w-md">{(g) => <GlassItem title={g.name} actions={<><Dia name={`Edit ${g.name}`} trigger={<GlassItemAction>Edit</GlassItemAction>} /><GlassMenu><GlassMenuTrigger asChild><GlassItemAction>More {g.id}</GlassItemAction></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => set((x) => x.filter((o) => o.id !== g.id))}>Remove</GlassMenuItem></GlassMenuContent></GlassMenu></>} />}</GlassVirtualList></main> }
export const LeadDeep = () => { const [items, set] = useState([['a', 'Anna', 5], ['b', 'Bert', 4], ['c', 'Carl', 3], ['d', 'Dora', 2]].map(([id, name, score]) => ({ id: id as string, name: name as string, score: score as number }))); const [who, setWho] = useState<string | null>(null); return <main className="p-4"><GlassLeaderboard className="max-w-md" items={items.map((i) => ({ ...i, onSelect: () => setWho(i.id) }))} /><GlassDialog open={who !== null} onOpenChange={(o) => o || setWho(null)}><GlassDialogContent><GlassDialogTitle>Points for {who}</GlassDialogTitle><GlassButton onClick={() => { set(items.map((i) => (i.id === who ? { ...i, score: 9 } : i))); setWho(null) }}>Give 9</GlassButton></GlassDialogContent></GlassDialog></main> }
export const BellPrevent = () => <main className="flex justify-end p-4"><GlassNotificationBell defaultItems={[{ id: '1', title: 'Go', href: '#there', onSelect: (e) => { e.preventDefault(); L('select', act()) } }, { id: '2', title: 'Stay' }]} onItemsChange={(x) => L('items', x.map((i) => !!i.read).join())} onOpenChange={(o) => L('open', o)} /></main>
export const BellOpensDialog = () => { const [who, set] = useState<string | null>(null); return <main className="flex justify-end p-4"><GlassNotificationBell defaultItems={['Ana', 'Bo'].map((t) => ({ id: t, title: t, onSelect: () => set(t) }))} /><GlassDialog open={!!who} onOpenChange={(o) => o || set(null)}><GlassDialogContent><GlassDialogTitle>From {who}</GlassDialogTitle><GlassInput aria-label="Reply" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main> }
export const AppsOpensDialog = () => { const [who, set] = useState<string | null>(null); return <main className="p-4"><GlassAppSwitcher apps={[{ value: 'a', label: 'Anna' }, { value: 'b', label: 'Bert' }]} value="a" onValueChange={(v) => set(v)} /><GlassDialog open={!!who} onOpenChange={(o) => o || set(null)}><GlassDialogContent><GlassDialogTitle>Go to {who}</GlassDialogTitle><GlassInput aria-label="Reply" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main> }
export const MonthDialog = () => { const [who, set] = useState<string | null>(null); return <main className="p-4"><GlassMonthPicker aria-label="Month" today="2026-10-16" onValueChange={set} /><GlassDialog open={!!who} onOpenChange={(o) => o || set(null)}><GlassDialogContent><GlassDialogTitle>Close {who}?</GlassDialogTitle><GlassInput aria-label="Reply" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></main> }
