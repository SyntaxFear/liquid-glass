import { useEffect, useRef, useState } from 'react'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const w = window as any
const log = (...a: any[]) => (w.log ??= []).push(a.join(' '))
const goods = [['mug', 'Enamel mug', 24, '#0f766e'], ['lamp', 'Reading lamp', 89.5, '#b45309'], ['pack', 'Ridge backpack', 84, '#0a5fd6'], ['tent', 'Two-person tent', 249, '#7e22ce'], ['stove', 'Camp stove', 61.25, '#be123c'], ['rope', 'Rope, 60 m', 120, '#15803d']] as const
const words: any = { en: { shop: 'Trail Supply', cart: 'Cart', add: 'Add', follow: 'Follow', following: 'Following', undo: 'Unfollow', d: 'Things that last, from a small shop in Tbilisi.' }, de: { shop: 'Trail-Ausrüstung', cart: 'Warenkorb', add: 'Hinzufügen', follow: 'Folgen', following: 'Gefolgt', undo: 'Entfolgen', d: 'Dinge, die halten, aus einem kleinen Laden in Tiflis.' } }
export const Shop = () => {
  const [lang, setLang] = useState('en'); const t = words[lang] ?? words.en
  useEffect(() => void (document.documentElement.lang = lang), [lang])
  const [items, setItems] = useState<GlassShoppingCartItem[] | null>(null)
  const [open, setOpen] = useState(false); const [followed, setFollowed] = useState(false); const [kind, setKind] = useState('all'); const [off, setOff] = useState(false)
  const server = useRef<GlassShoppingCartItem[]>([{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5, quantity: 1, max: 3 }])
  const fails = useRef({ remove: 1, pay: 1 })
  useEffect(() => { void wait(1000).then(() => setItems([...server.current])) }, [])
  const change = async (id: string, quantity: number) => { log('q', id, quantity); await wait(1000); server.current = server.current.map((i) => (i.id === id ? { ...i, quantity } : i)); setItems([...server.current]) }
  const remove = async (id: string) => { log('remove', id); await wait(1000); if (fails.current.remove-- > 0) { toast('Could not remove it'); throw new Error('no') } server.current = server.current.filter((i) => i.id !== id); setItems([...server.current]) }
  const add = async (id: string) => { log('add', id); const g = goods.find((x) => x[0] === id)!; await wait(600); const has = server.current.find((i) => i.id === id); server.current = has ? server.current.map((i) => (i.id === id ? { ...i, quantity: (i.quantity ?? 1) + 1 } : i)) : [...server.current, { id, title: g[1], price: g[2], quantity: 1, media: <div style={{ background: g[3] }} className="size-full" /> }]; setItems([...server.current]); toast(`${g[1]} is in your cart`, { action: { label: 'See it', onAction: () => setOpen(true) } }) }
  const pay = async () => { log('pay'); await wait(1200); if (fails.current.pay-- > 0) { toast('The bank did not answer'); throw new Error('bank') } await wait(10); setTimeout(() => { server.current = []; setItems([]) }, 1500) }
  w.server = server; w.push = () => setItems([...server.current])
  const n = (items ?? []).reduce((s, i) => s + (i.quantity ?? 1), 0)
  const cart = (bare: boolean) => <GlassShoppingCart variant={bare ? 'bare' : 'panel'} title={bare ? null : t.cart} aria-label={bare ? t.cart : undefined} items={items ?? []} empty={items ? undefined : <p className="p-8 text-center">Loading…</p>} onQuantityChange={change} onRemove={remove} onCheckout={pay} adjustments={[{ label: 'Delivery', amount: 4.5 }, ...(off ? [{ label: 'HELLO20', amount: -20 }] : [])]}><GlassCoupon offer="$20 off" title="First order" code="HELLO20" onApply={async () => { await wait(700); setOff(true) }} /></GlassShoppingCart>
  return (
    <div className="flex min-h-dvh flex-col bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassNavbar className="sticky top-3 z-40 mx-3 mt-3"><GlassNavbarBrand href="#">Trail</GlassNavbarBrand><GlassNavbarActions>
        <GlassAppSwitcher variant="plain" align="end" defaultValue="shop" apps={[{ value: 'shop', label: 'Shop', color: '#1e6ef4' }, { value: 'maps', label: 'Maps', color: '#168529' }, { value: 'club', label: 'Club', color: '#b45309' }]} onValueChange={(v) => log('app', v)}><GlassSoftButton>All apps</GlassSoftButton></GlassAppSwitcher>
        <GlassThemeSwitcher variant="plain" compact /></GlassNavbarActions></GlassNavbar>
      <main className="mx-auto w-full max-w-5xl px-4 pt-4 pb-16">
        <GlassPageHeader className="top-20" title={t.shop} description={t.d} back={<GlassPageHeaderBack href="#shops">Shops</GlassPageHeaderBack>} actions={<><GlassFollowButton variant="soft" size="lg" label={t.follow} pressedLabel={t.following} undoLabel={t.undo} pressed={followed} onPressedChange={async (on) => { log('follow', on); await wait(500); setFollowed(on) }} /><GlassSoftButton size="lg" variant="solid" onClick={() => setOpen(true)}>{t.cart} {n}</GlassSoftButton></>}>
          <GlassTabs aria-label="Kind" value={kind} onValueChange={setKind} options={[{ value: 'all', label: 'All' }, { value: 'home', label: 'Home' }, { value: 'trail', label: 'Trail' }]} />
        </GlassPageHeader>
        <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
          <ul className="grid gap-4 sm:grid-cols-2">{goods.filter((_, i) => kind === 'all' || (kind === 'home') === (i < 2)).map(([id, name, price, c]) => <li key={id} className="rounded-3xl p-4 text-white" style={{ background: c }}><div className="h-40" /><p className="font-semibold">{name}</p><p>${price}</p><GlassButton size="sm" onClick={() => add(id)} aria-label={`${t.add} ${name}`}>{t.add}</GlassButton></li>)}</ul>
          <aside className="flex flex-col gap-4"><div className="max-lg:hidden">{cart(false)}</div><GlassPanel className="flex items-center gap-4 p-4"><GlassAnalogClock size="md" timeZone="Asia/Tbilisi" label="Tbilisi" seconds /><p className="min-w-0 text-sm">Open from 10 to 19. Ask us anything, we answer the same day.</p></GlassPanel></aside>
        </div>
      </main>
      <GlassFooter className="mt-auto"><GlassFooterBrand href="#" description="Since 2014.">Trail Supply</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Shop"><GlassFooterLink href="#a">Tents</GlassFooterLink><GlassFooterLink href="#b" current>Lamps</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Help"><GlassFooterLink href="#c">Returns</GlassFooterLink><GlassFooterLink href="#d">Delivery</GlassFooterLink></GlassFooterGroup></GlassFooterLinks>
        <GlassFooterEnd>© 2026 Trail <GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterActions><GlassThemeSwitcher size="sm" /><GlassLanguageSwitcher size="sm" side="top" align="end" languages={['en', 'de']} value={lang} onValueChange={async (l) => { log('lang', l); await wait(500); setLang(l) }} /></GlassFooterActions></GlassFooterEnd></GlassFooter>
      <GlassSheet side="right" open={open} onOpenChange={setOpen}><GlassSheetContent initialFocus="content"><GlassSheetTitle>{t.cart}</GlassSheetTitle><GlassSheetBody>{cart(true)}</GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassToaster />
    </div>
  )
}
