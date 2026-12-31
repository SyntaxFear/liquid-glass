import { useEffect, useRef, useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'

const w = globalThis as any; w.L = []
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const KINDS = ['wood', 'cloth', 'light']
const ALL = Array.from({ length: 24 }, (_, i) => ({ id: 'p' + i, title: ['Oak stool', 'Linen throw', 'Reading lamp', 'Ash shelf', 'Wool rug', 'Lantern'][i % 6] + ' ' + (i + 1), kind: KINDS[i % 3], price: 20 + i * 3.5, likes: 5 + i * 97, h: 100 + (i * 53) % 140, max: i % 4 === 0 ? 2 : undefined, words: 'Made by hand in a small workshop. '.repeat(1 + (i * 7) % 4) }))
type P = (typeof ALL)[number]
const ACC = [{ value: 'ana', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'ivo', name: 'Ivo Lang', email: 'ivo@example.com' }]
const save = async () => { await wait(300) }

export function Shop() {
  const [path, go] = useState('shop')
  const [who, setWho] = useState<string | null>('ana'); const user = ACC.find((a) => a.value === who) ?? null
  const [goods, setGoods] = useState<P[] | null>(null)
  const [kind, setKind] = useState<string | null>('all'); const [sort, setSort] = useState('new')
  const [liked, setLiked] = useState<Record<string, boolean>>({ p1: true })
  const [cart, setCart] = useState<{ id: string; title: string; price: number; quantity: number; max?: number }[]>([])
  const [bag, setBag] = useState(false); const [out, setOut] = useState(false)
  const [orders, setOrders] = useState<{ no: number; items: typeof cart }[]>([]); const tries = useRef(0)
  const [dark, setDark] = useState(false); const [zero, setZero] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGoods(ALL), 700); return () => clearTimeout(t) }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const nav = (p: string) => (e?: any) => { e?.preventDefault?.(); go(p); window.scrollTo(0, 0) }
  const add = (p: { id: string; title: string; price: number; max?: number }) => {
    setCart((c) => c.some((i) => i.id === p.id) ? c.map((i) => (i.id === p.id ? { ...i, quantity: Math.min(i.max ?? 99, i.quantity + 1) } : i)) : [...c, { ...p, quantity: 1 }])
    toast.success(`${p.title} is in your bag`, { action: { label: 'Open', onAction: () => setBag(true) } })
  }
  const remove = async (id: string) => { await wait(250); const it = cart.find((i) => i.id === id)!, at = cart.indexOf(it); setCart((c) => c.filter((i) => i.id !== id)); toast('Taken out', { action: { label: 'Undo', onAction: () => setCart((c) => c.some((i) => i.id === id) ? c : [...c.slice(0, at), it, ...c.slice(at)]) } }) }
  const pay = async () => { await wait(700); if (tries.current++ === 0) { toast.error('The bank did not answer'); throw new Error('bank') } setOrders((o) => [{ no: 1001 + o.length, items: cart }, ...o]); setCart([]); setBag(false); go('orders'); window.scrollTo(0, 0); toast.success('Thank you') }
  const count = cart.reduce((n, i) => n + i.quantity, 0)
  const seen = (goods ?? []).filter((g) => path === 'liked' ? liked[g.id] : kind === 'all' || g.kind === kind).sort((a, b) => sort === 'price' ? b.price - a.price : 0)
  const link = (p: string, name: string) => <GlassNavbarLink href={'#' + p} current={path === p} onClick={nav(p)}>{name}</GlassNavbarLink>
  return (
    <div className="flex min-h-dvh flex-col text-neutral-900 dark:text-white">
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#shop" onClick={nav('shop')}>Oak</GlassNavbarBrand>
        <GlassNavbarLinks>{link('shop', 'Shop')}{link('room', 'Room')}{link('liked', 'Liked')}{link('orders', 'Orders')}</GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassAppSwitcher variant="plain" align="end" value="shop" onValueChange={(v) => { w.L.push('app ' + v); if (v === 'journal') nav('room')() }} apps={[{ value: 'shop', label: 'Shop', color: '#1e6ef4' }, { value: 'journal', label: 'Journal', color: '#168529' }, { value: 'care', label: 'Care', color: '#b45309', disabled: true }]}><GlassSoftButton onClick={() => w.L.push('all apps')}>All apps</GlassSoftButton></GlassAppSwitcher>
          <GlassNavbarAction onClick={() => setBag(true)}>{`Bag ${count}`}</GlassNavbarAction>
          <GlassUserMenu user={user} variant="plain">
            {user ? <><GlassUserMenuAccounts accounts={ACC} value={who!} onValueChange={(v) => { setWho(v); setCart([]); setLiked(v === 'ana' ? { p1: true } : {}) }} />
              <GlassMenuSeparator /><GlassMenuItem onSelect={() => setDark((d) => !d)}>{dark ? 'Light' : 'Dark'}</GlassMenuItem><GlassMenuItem onSelect={nav('orders')}>My orders</GlassMenuItem><GlassMenuItem onSelect={() => setOut(true)}>Sign out</GlassMenuItem></>
              : <GlassMenuItem onSelect={() => setWho('ana')}>Sign in</GlassMenuItem>}
          </GlassUserMenu>
        </GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        {(path === 'shop' || path === 'liked') && <>
          <h1 className="mb-4 text-2xl font-semibold">{path === 'shop' ? 'Everything' : 'What you liked'}</h1>
          {path === 'shop' && <div className="mb-6 flex flex-wrap gap-3">
            <GlassSelect label="Kind" value={kind} onValueChange={setKind} options={[{ value: 'all', label: 'All kinds' }, { value: 'wood', label: 'Wood' }, { value: 'cloth', label: 'Cloth' }, { value: 'light', label: 'Light' }]} />
            <GlassTabs aria-label="Sort" value={sort} onValueChange={setSort} options={[{ value: 'new', label: 'New' }, { value: 'price', label: 'Price' }]} />
          </div>}
          {!goods ? <GlassMasonryGrid>{[120, 200, 160, 240, 90, 180].map((h, i) => <GlassSkeleton key={i} style={{ height: h }} className="w-full" />)}</GlassMasonryGrid>
            : <GlassMasonryGrid className="gap-4" role="list" aria-label="Goods">
              {seen.map((g) => <GlassPanel key={g.id} role="listitem" data-g={g.id} className="p-4">
                <div className="mb-3 rounded-xl bg-[#c9a27a]" style={{ height: g.h }} />
                <h2 className="font-semibold">{g.title}</h2><p className="text-sm opacity-70">{g.words}</p>
                <div className="mt-3 flex items-center justify-between gap-2"><span>${g.price}</span><div className="flex gap-1">
                  <GlassLikeButton variant="soft" size="sm" label={`Like ${g.title}`} count={g.likes + (liked[g.id] && g.id !== 'p1' ? 1 : 0)} pressed={!!liked[g.id]} onPressedChange={async (on) => { setLiked((l) => ({ ...l, [g.id]: on })); await save(); if (g.id === 'p3') { setLiked((l) => ({ ...l, [g.id]: !on })); throw new Error('no') } }} />
                  <GlassSoftButton size="sm" onClick={() => add(g)} aria-label={`Add ${g.title}`}>Add</GlassSoftButton></div></div>
              </GlassPanel>)}
            </GlassMasonryGrid>}
          {goods && !seen.length && <p>Nothing yet.</p>}
        </>}
        {path === 'room' && <>
          <h1 className="mb-4 text-2xl font-semibold">A room for reading</h1>
          <GlassHotspots aria-label="The room">
            <svg viewBox="0 0 1200 800" className="block h-auto w-full" role="img" aria-label="A chair by a window"><rect width="1200" height="800" fill="#9fb8a8" /><rect x="700" y="80" width="360" height="380" fill="#dfeef8" /><rect x="180" y="380" width="360" height="300" rx="40" fill="#8a4b2a" /><circle cx="620" cy="300" r="60" fill="#ffd76a" /></svg>
            {[[30, 60, ALL[0]], [52, 37, ALL[2]], [90, 85, ALL[4]]].map(([x, y, g]: any, i) => <GlassHotspot key={g.id} x={x} y={y} label={g.title} mark={i + 1}>
              <GlassPopoverTitle>{g.title}</GlassPopoverTitle><GlassPopoverDescription>{g.words}</GlassPopoverDescription>
              <div className="mt-3 flex items-center justify-between gap-2"><GlassLikeButton variant="soft" label={`Like ${g.title}`} count={g.likes + (liked[g.id] ? 1 : 0)} pressed={!!liked[g.id]} onPressedChange={(on) => { setLiked((l) => ({ ...l, [g.id]: on })); return save() }} /><GlassSoftButton variant="solid" onClick={() => add(g)}>Add to bag</GlassSoftButton></div>
            </GlassHotspot>)}
            <GlassHotspot x={74} y={30} label="To the shop" mark="→" onClick={nav('shop')} />
          </GlassHotspots>
          <p className="py-8">{'Light falls from the left. '.repeat(60)}</p>
        </>}
        {path === 'orders' && <>
          <h1 className="mb-4 text-2xl font-semibold">Orders</h1>
          {!user ? <p>Sign in to see them.</p> : !orders.length ? <p>No orders.</p> : <GlassTabs aria-label="Which" options={[{ value: 'open', label: 'Open' }, { value: 'done', label: 'Done' }]} defaultValue="open" />}
          {orders.map((o) => <GlassPanel key={o.no} className="mt-4 p-4" data-o={o.no}><div className="flex items-center justify-between"><h2 className="font-semibold">Order {o.no}</h2>
            <GlassDownloadButton variant="soft" iconOnly label={`Invoice ${o.no}`} filename={`${o.no}.txt`} onDownload={async ({ signal, progress }) => { for (let i = 1; i <= 8; i++) { await wait(120); if (signal.aborted) { w.L.push('stopped'); throw signal.reason } progress(i / 8) } if (zero) throw new Error('x'); return new Blob(['invoice']) }} onDownloaded={() => w.L.push('downloaded')} onDownloadError={() => { w.L.push('failed'); toast.error('No invoice') }} /></div>
            <GlassShoppingCart variant="bare" title={null} aria-label={`Order ${o.no}`} items={o.items} adjustments={[{ label: 'Delivery', amount: 4.5 }]} /></GlassPanel>)}
          <label className="mt-6 block"><input type="checkbox" checked={zero} onChange={(e) => setZero(e.target.checked)} /> Server down</label>
        </>}
      </main>
      <GlassFooter className="mt-auto">
        <GlassFooterBrand href="#shop" onClick={nav('shop')} description="Things for a room, since 2014.">Oak</GlassFooterBrand>
        <GlassFooterLinks>
          <GlassFooterGroup title="Shop"><GlassFooterLink href="#shop" current={path === 'shop'} onClick={nav('shop')}>Everything</GlassFooterLink><GlassFooterLink href="#room" current={path === 'room'} onClick={nav('room')}>The room</GlassFooterLink></GlassFooterGroup>
          <GlassFooterGroup title="You"><GlassFooterLink href="#orders" current={path === 'orders'} onClick={nav('orders')}>Your orders</GlassFooterLink><GlassFooterLink href="#liked" current={path === 'liked'} onClick={nav('liked')}>Liked things</GlassFooterLink></GlassFooterGroup>
        </GlassFooterLinks>
        <GlassFooterEnd>© 2026 Oak<GlassFooterLink href="#terms">Terms</GlassFooterLink><GlassFooterActions><GlassSoftButton size="sm" onClick={() => setDark((d) => !d)}>{dark ? 'Light page' : 'Dark page'}</GlassSoftButton></GlassFooterActions></GlassFooterEnd>
      </GlassFooter>
      <GlassBackToTop showProgress />
      <GlassSheet side="right" open={bag} onOpenChange={setBag}><GlassSheetContent><GlassSheetTitle>Your bag</GlassSheetTitle><GlassSheetBody>
        <GlassShoppingCart variant="bare" title={null} aria-label="Bag" items={cart} onQuantityChange={(id, quantity) => setCart((c) => c.map((i) => (i.id === id ? { ...i, quantity } : i)))} onRemove={remove} adjustments={cart.length ? [{ label: 'Delivery', amount: 4.5 }] : []} onCheckout={() => pay()}>
          <GlassForm onSubmit={async ({ code }: { code: string }) => { await wait(300); if (code !== 'OAK') return { code: 'No such code.' }; toast.success('Code taken') }}><GlassField name="code"><GlassFieldLabel>Code</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write a code.</GlassFieldError></GlassField><GlassFormMessage sent="Taken." /><GlassFormSubmit>Use code</GlassFormSubmit></GlassForm>
        </GlassShoppingCart></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={out} onOpenChange={setOut} alert><GlassDialogContent><GlassDialogTitle>Sign out?</GlassDialogTitle><GlassDialogDescription>Your bag is emptied.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setWho(null); setCart([]); setLiked({}); setOrders([]) }}>Sign out</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </div>
  )
}
