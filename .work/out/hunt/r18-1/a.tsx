import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
const w = window as any, q = new URLSearchParams(location.search), at = q.get('at') ?? ''
const Page = ({ children, className = '' }: any) => <main className={`min-h-dvh bg-stage p-6 text-neutral-900 dark:text-white ${className}`}>{children}</main>
const send = (e: any) => { e.preventDefault(); w.sent = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) }
export function Reels() {
  const [c, setC] = useState<any>('2027-03-04')
  const f = <form onSubmit={send} className="flex flex-col items-start gap-4">
    <GlassDateReel aria-label="t" name="t" mode="time" defaultValue="09:30" minuteStep={5} onValueChange={(v) => { (w.t ??= []).push([Math.round(performance.now()), v]) }} />
    <GlassDateReel aria-label="d" name="d" mode="date" defaultValue="2027-01-31" min="2026-06-10" max="2028-03-20" onValueChange={(v) => { (w.d ??= []).push([Math.round(performance.now()), v]) }} />
    <GlassDateReel aria-label="c" name="c" mode="date" value={c} onValueChange={(v: any) => { (w.c ??= []).push(v); setTimeout(() => setC(v), 400) }} />
    <div className="flex gap-2"><GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton></div></form>
  return <Page>{at === 'dialog' ? <GlassDialog defaultOpen><GlassDialogContent className="w-[30rem]"><GlassDialogTitle>When</GlassDialogTitle>{f}</GlassDialogContent></GlassDialog> : f}</Page>
}
const rows = (Item: any) => ['Rename', 'Duplicate', 'Move', 'Delete'].map((x) => <Item key={x} onSelect={() => { (w.did ??= []).push(x) }}>{x}</Item>)
const Own = (p: any) => <button {...p} className="rounded-md border border-current/20 px-3 py-1.5 text-sm" />
function M({ id, side, align, sub, own, ...o }: any) { return <GlassMenu {...o}><GlassMenuTrigger asChild>{own ? <Own id={id}>{id}</Own> : <GlassSoftButton id={id}>{id}</GlassSoftButton>}</GlassMenuTrigger><GlassMenuContent side={side} align={align}>{rows(GlassMenuItem)}{sub && <><GlassMenuSeparator /><GlassMenuSub><GlassMenuSubTrigger>More</GlassMenuSubTrigger><GlassMenuSubContent>{rows(GlassMenuItem)}</GlassMenuSubContent></GlassMenuSub></>}</GlassMenuContent></GlassMenu> }
function D({ id, side, align, own, ...o }: any) { return <GlassDropdownMenu {...o}><GlassDropdownMenuTrigger asChild>{own === 'glass' ? <GlassButton id={id}>{id}</GlassButton> : <Own id={id}>{id}</Own>}</GlassDropdownMenuTrigger><GlassDropdownMenuContent side={side} align={align}>{rows(GlassDropdownMenuItem)}</GlassDropdownMenuContent></GlassDropdownMenu> }
export function Sides() { const S = at === 'd' ? D : M; return <Page className="grid place-items-center"><div className="grid grid-cols-3 gap-6">{['top', 'right', 'bottom', 'left'].flatMap((s) => ['start', 'center', 'end'].map((a) => <S key={s + a} id={`${s}-${a}`} side={s} align={a} />))}</div></Page> }
export function Edges() { const S = at === 'd' ? D : M; return <Page>{[['tl', 'left-2 top-2'], ['tr', 'right-2 top-2'], ['bl', 'left-2 bottom-2'], ['br', 'right-2 bottom-2'], ['ml', 'left-2 top-1/2'], ['mr', 'right-2 top-1/2']].map(([n, c]) => <div key={n} className={`fixed ${c}`}><S id={n} side={n[0] === 'm' ? 'right' : 'bottom'} /></div>)}</Page> }
export function Ways() {
  const [open, set] = useState(false)
  return <Page className="flex flex-wrap items-start gap-8 pt-24">
    <D id="center" over="center" /><D id="edge" over="edge" /><D id="edgeb" over="edge" from="bottom" own="glass" /><D id="glass" own="glass" /><M id="sub" sub />
    <M id="ctl" own open={open} onOpenChange={set} /><GlassButton id="prog" onClick={() => setTimeout(() => set(true), 300)}>prog</GlassButton>
    <GlassButtonGroup aria-label="g"><GlassButtonGroupItem>One</GlassButtonGroupItem><GlassMenu><GlassMenuTrigger asChild><GlassButtonGroupItem id="ingroup">In</GlassButtonGroupItem></GlassMenuTrigger><GlassMenuContent>{rows(GlassMenuItem)}</GlassMenuContent></GlassMenu></GlassButtonGroup>
    <GlassButtonGroup aria-label="h"><GlassButtonGroupItem>One</GlassButtonGroupItem><GlassDropdownMenu><GlassDropdownMenuTrigger asChild><GlassButtonGroupItem id="dgroup">Dn</GlassButtonGroupItem></GlassDropdownMenuTrigger><GlassDropdownMenuContent>{rows(GlassDropdownMenuItem)}</GlassDropdownMenuContent></GlassDropdownMenu></GlassButtonGroup>
  </Page>
}
export function Def() { return <Page className="flex gap-80 pt-24"><M id="mdef" own defaultOpen modal={false} /><D id="ddef" defaultOpen modal={false} /></Page> }
export function Boxed() { const inside = <><M id="m1" own sub /><D id="d1" /><div id="box" className="mt-3 h-40 overflow-auto"><table className="w-full"><tbody>{Array.from({ length: 14 }, (_, i) => <tr key={i}><td className="py-2">Row {i}</td><td className="text-right"><M id={`r${i}`} align="end" own /></td></tr>)}</tbody></table></div></>
  return <Page><GlassDialog><GlassDialogTrigger>dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>In</GlassDialogTitle>{inside}</GlassDialogContent></GlassDialog><GlassSheet><GlassSheetTrigger>sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>In</GlassSheetTitle>{inside}</GlassSheetContent></GlassSheet>{inside}</Page> }
