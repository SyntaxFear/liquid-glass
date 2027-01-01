'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { createDrawerController, GlassShareSheet, GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'

import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d = 'M5 12h14M12 5v14' }: { d?: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><path d={d} /></svg>
type Book = { id: string; title: string; by: string; free: boolean; about: string }
const BOOKS: Book[] = [['Solaris', 'Lem'], ['The Waves', 'Woolf'], ['Kokoro', 'Sōseki'], ['Ali and Nino', 'Said'], ['Austerlitz', 'Sebald'], ['The Knight in the Panther’s Skin', 'Rustaveli']].map(([title, by], i) => ({ id: 'b' + i, title, by, free: i % 3 !== 1, about: 'It stands on the second floor, by the window. '.repeat(i % 2 ? 1 : 4) }))
/** A town library: sidebar, a bell, a bag of books, a reading timer. */
export const App = () => {
  const [page, setPage] = useState('shelf')
  const [bag, setBag] = useState<GlassShoppingCartItem[]>([])
  const [news, setNews] = useState<GlassActivityEntry[]>([{ id: '1', people: [{ name: 'The library' }], action: 'keeps Solaris for you', time: Date.now() - 6e5, unread: true }, { id: '2', people: [{ name: 'Lia' }], action: 'asks for Kokoro back', time: Date.now() - 9e7, unread: true }])
  const [share, setShare] = useState<Book | null>(null)
  const [read, setRead] = useState<number>(25 * 60000)
  const [goal, setGoal] = useState(60)
  const [font, setFont] = useState<string | null>('Georgia')
  const [q, setQ] = useState('')
  const [hits, setHits] = useState<any>(undefined)
  const [open, setOpen] = useState<string[]>([])
  const [app, setApp] = useState<string | null>('books')
  const [look, setLook] = useState<Book | null>(null)
  const unread = news.filter((n) => n.unread).length
  W.news = () => setNews((n) => [{ id: 'z' + Math.random(), people: [{ name: 'Gio' }], action: 'likes your list', time: Date.now(), unread: true, group: 'like' }, ...n])
  useEffect(() => { if (page !== 'search') return; setHits(undefined); const t = setTimeout(() => setHits({ query: q, took: 12, results: BOOKS.filter((b) => b.title.toLowerCase().includes(q.toLowerCase())).map((b) => ({ ...b, copies: [{ shelf: 'B2', free: b.free }, { shelf: 'K1', free: false }] })) }), 300); return () => clearTimeout(t) }, [q, page])
  const take = (b: Book) => { setBag((x) => (x.some((i) => i.id === b.id) ? x : [...x, { id: b.id, title: b.title, description: b.by, price: 0.5, quantity: 1, max: 1 }])); toast(`${b.title} is in your bag`) }
  const pages = [['shelf', 'Shelf'], ['search', 'Search'], ['read', 'Reading']]
  return <GlassSidebarProvider className="min-h-dvh"><GlassSidebar className="w-60"><GlassSidebarContent aria-label="Library"><GlassSidebarMenu>{pages.map(([v, l]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton href={'#' + v} current={page === v} onClick={(e) => { e.preventDefault(); setPage(v) }}><span aria-hidden className="size-[18px]"><I /></span>{l}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent><GlassSidebarFooter><GlassAppSwitcher variant="plain" value={app} onValueChange={(v) => { log('app ' + v); setApp(v) }} apps={['books', 'films', 'music', 'papers', 'rooms', 'maps', 'games', 'archives', 'children', 'courses'].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }))} /></GlassSidebarFooter></GlassSidebar>
    <main id="main" className="min-w-0 flex-1 p-4 pb-24">
      <GlassPageHeader title={pages.find((x) => x[0] === page)![1]} back={<GlassSidebarTrigger />} actions={<>
        <GlassPopover><GlassPopoverTrigger aria-label={`News, ${unread} new`}>News {unread || ''}</GlassPopoverTrigger><GlassPopoverContent aria-label="News" className="w-80"><div className="max-h-72 overflow-auto"><GlassActivityFeed hold size="sm" aria-label="News" items={news} /></div><GlassSoftButton onClick={() => setNews((n) => n.map((x) => ({ ...x, unread: false })))}>Seen all</GlassSoftButton></GlassPopoverContent></GlassPopover>
        <GlassPopover><GlassPopoverTrigger>Bag {bag.length}</GlassPopoverTrigger><GlassPopoverContent aria-label="Bag" className="w-80"><GlassShoppingCart variant="bare" title="Bag" items={bag} labels={{ checkout: 'Borrow', success: 'Yours', empty: 'No books yet' }} currency="GEL" onQuantityChange={() => {}} onRemove={(id) => { log('out ' + id); setBag((x) => x.filter((b) => b.id !== id)) }} onCheckout={async () => { await wait(500); setBag([]) }} /></GlassPopoverContent></GlassPopover></>} />
      {page === 'shelf' && <div className="space-y-8"><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{BOOKS.map((b) => <GlassFlipCard key={b.id} aria-label={b.title} className="h-60 w-full p-5" front={<div className="space-y-2"><h2 className="pe-8 text-xl font-semibold">{b.title}</h2><p>{b.by}</p></div>} back={<div className="flex h-full flex-col gap-2"><p className="pe-8 text-sm">{b.about}</p><div className="mt-auto flex gap-2"><GlassSoftButton variant="solid" disabled={!b.free} onClick={() => take(b)}>Take</GlassSoftButton><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => setShare(b)}>Share</GlassMenuItem><GlassMenuItem onSelect={() => setLook(b)}>The record</GlassMenuItem></GlassMenuContent></GlassMenu></div></div>} />)}</div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{BOOKS.slice(0, 2).map((b) => <GlassCard key={b.id} className="flex items-center justify-between p-4"><span>{b.title}</span><GlassRadialMenu size="sm" label={`${b.title}, do`} items={[{ label: 'Take', icon: <I />, onSelect: () => take(b) }, { label: 'Share', icon: <I d="M4 12h16" />, onSelect: () => setShare(b) }, { label: 'Record', icon: <I d="M12 4v16" />, onSelect: () => setLook(b) }]} /></GlassCard>)}</div></div>}
      {page === 'search' && <div className="max-w-xl space-y-4"><GlassInput aria-label="Title" placeholder="Title" value={q} onChange={(e: any) => setQ(e.target.value)} className="w-full" /><div className="flex gap-2"><GlassButton onClick={() => setOpen(['/results', ...Array.from({ length: 6 }, (_, i) => `/results/${i}`)])}>Open all</GlassButton><GlassButton onClick={() => setOpen([])}>Close all</GlassButton></div><GlassJsonViewer title="answer.json" data={hits} expanded={open} onExpandedChange={(e) => { log('open ' + e.length); setOpen(e) }} className="h-80" /></div>}
      {page === 'read' && <div className="max-w-xl space-y-6"><GlassAccordion><GlassAccordionItem value="t"><GlassAccordionTrigger>Time to read</GlassAccordionTrigger><GlassAccordionContent><GlassDurationPicker aria-label="Read for" max={goal * 60000} min={5 * 60000} step={5} value={read} onValueChange={(v) => { log('read ' + v / 60000); setRead(v) }} /></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="l"><GlassAccordionTrigger>Letters</GlassAccordionTrigger><GlassAccordionContent><GlassFontPicker aria-label="Letters" value={font} onValueChange={setFont} className="w-64" /></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
        <div className="flex flex-wrap items-center gap-3"><GlassButton onClick={() => setRead((r) => Math.min(goal * 60000, r + 5 * 60000))}>5 more</GlassButton><GlassSelect label="At most" value={String(goal)} onValueChange={(v) => { setGoal(Number(v)); setRead((r) => Math.min(r, Number(v) * 60000)) }} options={['30', '60', '240'].map((v) => ({ value: v, label: v + ' min' }))} /><span data-read="">{read / 60000} min</span></div>
        <GlassCardStack aria-label="Pages" className="h-56" loop cardClassName="p-6">{['First', 'Second'].map((t) => <div key={t} style={{ fontFamily: font ?? undefined }}><p>{t} page. Ali looked at the sea, and at the hills behind it.</p><GlassInput aria-label={t + ' note'} placeholder="A note" /></div>)}</GlassCardStack></div>}
    </main>
    <GlassShareSheet open={!!share} onOpenChange={(o) => !o && setShare(null)}><GlassShareSheetContent title={share?.title ?? ''} url={`/b/${share?.id}`}><GlassShareSheetRow label="People">{['Christopher', 'Maximilian Konstantinidis', 'Lia', 'Gio', 'Bartholomew', 'Elisabeth', 'Anna-Magdalena', 'Zo'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={() => { log('to ' + n); toast('Sent to ' + n) }} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="See the record" onSelect={() => setLook(share)} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
    <GlassDialog open={!!look} onOpenChange={(o) => !o && setLook(null)}><GlassDialogContent><GlassDialogTitle>{look?.title}</GlassDialogTitle><GlassJsonViewer variant="bare" data={look} aria-label="Record" /></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </GlassSidebarProvider>
}
