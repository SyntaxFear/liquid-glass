import { useMemo, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassVirtualList, createVirtualListController } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCarousel, GlassCarouselItem, GlassCarouselSlides, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselNext, GlassCarouselPrevious } from '@/components/liquid-glass/glass-carousel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
const say = (...a: any[]) => ((window as any).heard ??= []).push(a.join(' '))
const LETTERS = Array.from({ length: 3000 }, (_, i) => ({ id: `l${i}`, from: `Letter ${i + 1}`, text: i % 4 ? 'Short.' : 'Two walkers have asked for a guide on Sunday, with one rope between them, and would like to be back before dark.' }))
/** Post: found by a word, opened in a sheet, taken out by a swipe, the row's menu or in the sheet, put back by the toast. */
export function Post() {
  const [all, setAll] = useState(LETTERS), [q, setQ] = useState(''), [open, setOpen] = useState<string | null>(null), [list] = useState(createVirtualListController)
  const shown = useMemo(() => all.filter((l) => l.from.includes(q)), [all, q]); const one = all.find((l) => l.id === open)
  const drop = (id: string) => { const at = all.findIndex((l) => l.id === id), gone = all[at]; setAll((a) => a.filter((l) => l.id !== id)); toast(`${gone.from} deleted`, { action: { label: 'Undo', onAction: () => { setAll((a) => [...a.slice(0, at), gone, ...a.slice(at)]) } } }) }
  return <div className="flex w-full max-w-sm flex-col gap-3"><GlassToaster /><GlassInput aria-label="Find" value={q} onChange={(e: any) => setQ(e.target.value)} />
    <GlassVirtualList aria-label="Letters" controller={list} items={shown} itemKey={(l) => l.id} className="h-[28rem]">{(l) => <GlassContextMenu><GlassContextMenuTrigger><GlassItem title={l.from} description={l.text} onClick={() => setOpen(l.id)} swipeActions={[{ label: 'Delete', icon: <span>x</span>, tone: 'red', onSelect: () => drop(l.id) }]} /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => drop(l.id)}>Throw away</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>}</GlassVirtualList>
    <GlassButton onClick={() => list.scrollTo(1500, { align: 'start' })}>To 1501</GlassButton><output data-n>{all.length}</output>
    <GlassSheet open={!!one} onOpenChange={(o) => !o && setOpen(null)}><GlassSheetContent><GlassSheetTitle>{one?.from}</GlassSheetTitle><GlassSheetBody>{one?.text}<GlassButton onClick={() => { setOpen(null); drop(one!.id) }}>Delete it</GlassButton></GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
/** A wallet: tickets side by side, one read at the gate, turned over for its receipt, in a sheet, how many people. */
export function Wallet() {
  const [state, setState] = useState<Record<string, any>>({ a: 'valid', b: 'valid', c: 'expired' }), [tab, setTab] = useState<'open' | 'all'>('all'), [n, setN] = useState<number | null>(2)
  const names: Record<string, string> = { a: 'Night of the Tides', b: 'Harbour to Hill', c: 'Old Port' }; const ids = Object.keys(names).filter((k) => tab === 'all' || state[k] === 'valid')
  const ticket = (k: string) => <GlassTicket title={names[k]} description="Harbour Hall" details={[{ label: 'Date', value: '14 Feb' }, { label: 'People', value: String(n) }]} code={`https://h.example/t/${k}/${n}`} number={`NT-${k}`} status={state[k]}><GlassSheet><GlassSheetTrigger size="sm">Show</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>{names[k]}</GlassSheetTitle><GlassSheetBody><GlassTicket title={names[k]} code={`https://h.example/t/${k}/${n}`} status={state[k]} /><GlassButton onClick={() => setState((s) => ({ ...s, [k]: s[k] === 'valid' ? 'used' : 'valid' }))}>Read at the gate</GlassButton></GlassSheetBody></GlassSheetContent></GlassSheet></GlassTicket>
  return <div className="flex w-full max-w-lg flex-col gap-4"><GlassTabs aria-label="Which" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'open', label: 'Open' }]} /><GlassNumberInput aria-label="People" min={1} max={9} value={n} onValueChange={setN} />
    <GlassCarousel aria-label="Tickets" slideSize="90cqw"><GlassCarouselSlides>{ids.map((k) => <GlassCarouselItem key={k}><div data-t={k}>{ticket(k)}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls><GlassCarouselPrevious /><GlassCarouselIndicators /><GlassCarouselNext /></GlassCarouselControls></GlassCarousel></div>
}
const TEXT = (n: number, w: string) => Array.from({ length: n }, (_, i) => <p key={i} className="py-2">{w} {i + 1}. Mix the flour and the water before you go to bed, and leave the salt out. It will look like nothing at all. That is right.</p>)
/** Articles by tabs, one of them short; the rest of one unfolds; one in a sheet; a long log. */
export function Reader() {
  const [tab, setTab] = useState<'long' | 'short' | 'log'>('long'), [more, setMore] = useState(false), sheet = useRef<HTMLElement>(null)
  return <div className="max-w-md">{tab !== 'log' && <GlassScrollProgress from="article" data-line="" />}<div className="sticky top-2 z-10"><GlassTabs aria-label="Which" value={tab} onValueChange={(t) => { setTab(t); scrollTo({ top: 0, behavior: 'instant' }) }} options={[{ value: 'long', label: 'Long' }, { value: 'short', label: 'Short' }, { value: 'log', label: 'Log' }]} /></div>
    {tab === 'log' ? <div className="relative"><GlassVirtualList aria-label="Log" items={LETTERS} className="h-96">{(l) => <GlassItem title={l.from} description={l.text} />}</GlassVirtualList><GlassScrollProgress className="absolute" data-line="" /></div>
      : <article key={tab}><h1>{tab}</h1>{TEXT(tab === 'long' ? (more ? 40 : 14) : 2, tab)}{tab === 'long' && <GlassButton onClick={() => setMore(!more)}>{more ? 'Less' : 'More'}</GlassButton>}</article>}
    <GlassSheet><GlassSheetTrigger>Terms</GlassSheetTrigger><GlassSheetContent className="h-[70dvh]"><GlassSheetTitle>Terms</GlassSheetTitle><div className="relative flex min-h-0 flex-1 flex-col"><GlassScrollProgress className="absolute" data-in-sheet="" /><GlassSheetBody data-body="">{TEXT(20, 'Term')}</GlassSheetBody></div></GlassSheetContent></GlassSheet>
    <div className="h-[900px]">After it</div></div>
}
