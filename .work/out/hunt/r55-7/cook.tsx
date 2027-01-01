'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Recipe = { id: string; name: string; line: string; oven: number; units: ('hours' | 'minutes' | 'seconds')[]; color: string; needs: [string, string, number][] }
/** A family's recipe book. */
const RECIPES: Recipe[] = [
  { id: 'khachapuri', name: 'Khachapuri', line: 'Cheese bread from Adjara, with an egg in the middle.', oven: 20 * 60000, units: ['hours', 'minutes'], color: '#c2410c', needs: [['flour', 'Flour, 1 kg', 1.2], ['sulguni', 'Sulguni, 400 g', 6.5], ['eggs', 'Eggs, 10', 2.9]] },
  { id: 'lamb', name: 'Lamb with quince', line: 'It wants a whole afternoon and no help.', oven: 210 * 60000, units: ['hours', 'minutes'], color: '#7c2d12', needs: [['lamb', 'Lamb shoulder, 2 kg', 31.8], ['quince', 'Quinces, 4', 5.2]] },
  { id: 'eggs', name: 'Eggs for the children', line: 'Soft for Nino, hard for Luka.', oven: 390000, units: ['minutes', 'seconds'], color: '#a16207', needs: [['eggs', 'Eggs, 10', 2.9], ['bread', 'Bread', 3]] },
  { id: 'plum', name: 'Plum cake', line: 'The one from the blue notebook.', oven: 55 * 60000, units: ['hours', 'minutes'], color: '#6d28d9', needs: [['flour', 'Flour, 1 kg', 1.2], ['plums', 'Plums, 1 kg', 4.4], ['butter', 'Butter', 2.75]] },
]
const ago = (min: number) => Date.now() - min * 60000
const FEED: GlassActivityEntry[] = [
  { id: 'f1', people: [{ name: 'Nino Beridze' }], action: 'cooked Plum cake', time: ago(40), group: 'plum' },
  { id: 'f2', people: [{ name: 'Luka Beridze' }], action: 'cooked Plum cake', time: ago(50), group: 'plum' },
  { id: 'f3', people: [{ name: 'Tamar Kldiashvili' }], action: 'cooked Plum cake', time: ago(60), group: 'plum' },
  { id: 'f4', people: [{ name: 'Giorgi' }], action: 'cooked Plum cake', time: ago(70), group: 'plum' },
  { id: 'f5', people: [{ name: 'Giorgi' }], action: 'wrote down Lamb with quince', time: ago(1500), unread: true },
]
let pays = 0
export const App = () => {
  const [page, setPage] = useState<'home' | 'recipe' | 'paid'>('home')
  const [id, setId] = useState('khachapuri')
  const [at, setAt] = useState(0)
  const [hidden, setHidden] = useState<string[]>([])
  const [cart, setCart] = useState<GlassShoppingCartItem[]>([])
  const [basket, setBasket] = useState(false)
  const [feed, setFeed] = useState(FEED)
  const [more, setMore] = useState(true)
  const [oven, setOven] = useState<number | null>(RECIPES[0].oven)
  const [left, setLeft] = useState<number | null>(null)
  const [ask, setAsk] = useState(false)
  const [view, setView] = useState('card')
  const [state, setState] = useState<'pending' | 'done'>('pending')
  const [app, setApp] = useState('recipes')
  const [have, setHave] = useState<string[]>([])
  const r = RECIPES.find((x) => x.id === id)!
  const left4 = RECIPES.filter((x) => !hidden.includes(x.id))
  const open = (x: Recipe) => { log('open ' + x.id); setId(x.id); setOven(x.oven); setLeft(null); setPage('recipe'); setView('card'); scrollTo(0, 0) }
  const told = (action: string) => setFeed((f) => [{ id: 'n' + Math.random(), people: [{ name: 'Mari' }], action, time: Date.now() }, ...f])
  W.news = () => told('looked in the fridge')
  useEffect(() => { if (left === null) return; if (left <= 0) { toast.success(`${r.name} is ready`); told('cooked ' + r.name); setLeft(null); return } const t = setTimeout(() => setLeft(left - 30000), 200); return () => clearTimeout(t) }, [left])
  const add = (x: Recipe) => { const miss = x.needs.filter(([n]) => !have.includes(n)); setCart((c) => { const out = [...c]; for (const [nid, title, price] of miss) { const i = out.findIndex((o) => o.id === nid); if (i < 0) out.push({ id: nid, title, price, quantity: 1, max: 12 }); else out[i] = { ...out[i], quantity: (out[i].quantity ?? 1) + 1 } } return out }); toast(`${miss.length} things in the basket`, { action: { label: 'See it', onAction: () => setBasket(true) } }) }
  const count = cart.reduce((n, c) => n + (c.quantity ?? 1), 0)
  const body = page === 'paid' ? <GlassResultPage autoFocus kind={state} title={state === 'pending' ? 'Asking the shop' : 'It comes at five'} details={<GlassDescriptionList><GlassDescriptionItem label="Order" copy>KB-204</GlassDescriptionItem><GlassDescriptionItem label="Where to">Chavchavadze 12</GlassDescriptionItem></GlassDescriptionList>} actions={<><GlassResultPageAction onClick={() => { setPage('home') }}>Back to the book</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setBasket(true)}>Basket</GlassResultPageAction></>}>{state === 'pending' ? 'It takes a moment.' : 'Somebody has to be at home.'}</GlassResultPage>
    : page === 'recipe' ? <>
      <GlassPageHeader className="top-20" title={r.name} description={r.line} back={<GlassPageHeaderBack asChild><button onClick={() => { setPage('home') }}>Book</button></GlassPageHeaderBack>} actions={<>
        <GlassShareSheet><GlassShareSheetTrigger asChild><GlassSoftButton size="lg">Share</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title={r.name} url={`/r/${r.id}`}>
          <GlassShareSheetRow label="People">{['Nino Beridze', 'Luka Beridze', 'Tamar Kldiashvili', 'Giorgi', 'Grandmother Elene', 'Ana', 'Sandro'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={async () => { log('send ' + n); await wait(500); if (n === 'Giorgi') throw new Error('no') ; toast('Sent to ' + n) }} />)}</GlassShareSheetRow>
          <GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Put in the basket" onSelect={() => add(r)} /><GlassShareSheetAction label="Ask before" onSelect={() => setAsk(true)} /></GlassShareSheetActions>
        </GlassShareSheetContent></GlassShareSheet>
        <GlassSoftButton size="lg" variant="solid" onClick={() => add(r)}>Buy</GlassSoftButton></>}><GlassTabs aria-label="Part" value={view} onValueChange={setView} options={[{ value: 'card', label: 'Card' }, { value: 'oven', label: 'Oven' }]} /></GlassPageHeader>
      <div hidden={view !== 'card'} className="space-y-6">
        <GlassFlipCard key={r.id} aria-label={r.name} className="h-72 w-full max-w-sm p-5" front={<div className="flex h-full flex-col justify-between"><h2 className="pe-8 text-xl font-semibold">{r.name}</h2><div className="h-32 rounded-2xl" style={{ background: r.color }} /><p>{r.needs.length} things to buy</p></div>} back={<div className="flex flex-col items-start gap-3"><h2 className="pe-8 font-semibold">Is it in the house?</h2>{r.needs.map(([n, t]) => <Checkbox key={n} label={t} checked={have.includes(n)} onChange={(c: boolean) => { log(`have ${n} ${c}`); setHave((h) => (c ? [...h, n] : h.filter((o) => o !== n))) }} />)}<GlassSoftButton onClick={() => add(r)}>Buy the rest</GlassSoftButton></div>} />
        {Array.from({ length: 9 }, (_, i) => <p key={i} className="max-w-prose leading-7">{i + 1}. Warm the milk, rub the flour and the butter together, and leave the bowl under a cloth until it has grown to twice its size. Look at it now and then.</p>)}
      </div>
      <div hidden={view !== 'oven'} className="space-y-5"><GlassPanel className="flex flex-wrap items-center gap-6 p-6"><GlassDurationPicker aria-label="In the oven for" units={r.units} step={r.units.includes('seconds') ? 15 : 5} min={60000} max={r.units.includes('seconds') ? 20 * 60000 : 8 * 3600000} disabled={left !== null} value={oven} onValueChange={(v) => { log('oven ' + v / 60000); setOven(v) }} />
        <div className="space-y-2"><p data-left="">{left === null ? `${(oven ?? 0) / 60000} min` : `${left / 60000} min left`}</p>{left === null ? <GlassButton onClick={() => setLeft(oven)}>Start</GlassButton> : <GlassButton onClick={() => setLeft(null)}>Stop</GlassButton>}</div></GlassPanel></div>
    </> : <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
      <section className="min-w-0 space-y-4"><h1 className="text-3xl font-semibold">Tonight?</h1>
        <GlassCardStack aria-label="Tonight" className="h-64 max-w-80" value={at} onValueChange={(v) => { log('top ' + v); setAt(v) }} empty="You do not want anything">{left4.map((x) => <article key={x.id} className="flex h-full flex-col gap-2"><div className="h-16 rounded-2xl" style={{ background: x.color }} /><h2 className="text-lg font-semibold">{x.name}</h2><p className="text-sm opacity-70">{x.line}</p><div className="mt-auto flex gap-2"><GlassSoftButton variant="solid" onClick={() => open(x)}>Cook it</GlassSoftButton><GlassSoftButton onClick={() => { const was = hidden; setHidden([...hidden, x.id]); toast('Not ' + x.name, { action: { label: 'Undo', onAction: () => setHidden(was) } }) }}>Never</GlassSoftButton></div></article>)}</GlassCardStack></section>
      <section className="min-w-0 space-y-8"><h2 className="text-xl font-semibold">In the family</h2><GlassActivityFeed hold aria-label="Family" items={feed} onLoadMore={more ? async () => { await wait(300); setFeed((f) => [...f, { id: 'old', people: [{ name: 'Elene' }], action: 'started the blue notebook', time: '2001-02-03T10:00' }]); setMore(false) } : undefined} /></section>
    </div>
  return <div className="min-h-dvh">
    <GlassNavbar><GlassNavbarBrand href="#home">Blue book</GlassNavbarBrand>
      <GlassNavbarLinks><GlassNavbarLink href="#book" current={page === 'home'} onClick={(e: any) => { e.preventDefault(); setPage('home') }}>Book</GlassNavbarLink><GlassNavbarLink href="#last" onClick={(e: any) => { e.preventDefault(); open(RECIPES[3]) }}>Last one</GlassNavbarLink></GlassNavbarLinks>
      <GlassNavbarActions><GlassNavbarAction onClick={() => setBasket(true)}>Basket {count}</GlassNavbarAction><GlassAppSwitcher variant="plain" align="end" value={app} onValueChange={(v) => { log('app ' + v); setApp(v) }} apps={[{ value: 'recipes', label: 'Recipes', color: '#c2410c' }, { value: 'pantry', label: 'Pantry', color: '#15803d' }, { value: 'planner', label: 'Week planner', color: '#1d4ed8' }, { value: 'wine', label: 'Cellar', disabled: true }]}><GlassSoftButton asChild><a href="#all">All of them</a></GlassSoftButton></GlassAppSwitcher></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-5xl space-y-6 p-4 pt-8">{app === 'recipes' ? body : <p>{app}</p>}</main>
    <GlassSheet side="right" open={basket} onOpenChange={setBasket}><GlassSheetContent initialFocus="content"><GlassSheetTitle>Basket</GlassSheetTitle><GlassSheetBody>
      <GlassShoppingCart variant="bare" title={null} aria-label="Basket" items={cart} adjustments={count ? [{ label: 'Delivery', amount: count > 5 ? 0 : 3.5 }] : []} onQuantityChange={(n, q) => { log(`${n} ${q}`); setCart((c) => c.map((i) => (i.id === n ? { ...i, quantity: q } : i))) }} onRemove={(n) => { const was = cart; setCart((c) => c.filter((i) => i.id !== n)); toast('Taken out', { action: { label: 'Undo', onAction: () => setCart(was) } }) }} onCheckout={async () => { await wait(600); if (pays++ === 0) throw new Error('bank'); setState('pending'); setPage('paid'); setApp('recipes'); setBasket(false); setCart([]); setTimeout(() => setState('done'), 1500) }} />
    </GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Ask Giorgi first?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => toast('Asked')}>Ask</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
