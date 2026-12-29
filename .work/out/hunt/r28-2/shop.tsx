import { useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = window as any
const log = (n: string, v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const pic = (bg: string, fg: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 600 400"><path fill="${bg}" d="M0 0h600v400H0z"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 53) % 400}" r="${6 + (i % 7)}" fill="${fg}"/><text x="${(i * 97) % 600}" y="${(i * 53) % 400}" font-size="7">n${i}</text>`).join('')}</svg>`)}`
const GOODS = [{ id: 'mug', title: 'Enamel mug', price: 24, bg: '#f3c9a5', fg: '#1f5f7a' }, { id: 'lamp', title: 'Reading lamp', price: 89.5, bg: '#dfe6ef', fg: '#e4573d' }, { id: 'rug', title: 'Wool rug', price: 240, bg: '#d8ead9', fg: '#2e7d5b' }]
export const Shop = () => {
  const [items, setItems] = useState<GlassShoppingCartItem[]>([])
  const [news, setNews] = useToastNotifications()
  const [at, setAt] = useState('mug')
  const [open, setOpen] = useState(false)
  const good = GOODS.find((g) => g.id === at)!
  const add = (id: string) => new Promise<void>((done) => setTimeout(() => {
    const g = GOODS.find((x) => x.id === id)!
    setItems((all) => all.some((i) => i.id === id) ? all.map((i) => i.id === id ? { ...i, quantity: (i.quantity ?? 1) + 1 } : i) : [...all, { id, title: g.title, price: g.price, quantity: 1, media: <GlassImage src={pic(g.bg, g.fg)} alt="" /> }])
    toast.success(`${g.title} is in your cart`, { action: { label: 'See cart', onAction: () => setOpen(true) } }); done()
  }, 250))
  const count = items.reduce((n, i) => n + (i.quantity ?? 1), 0)
  w.items = items
  return (
    <div className="flex min-h-dvh flex-col">
      <GlassNavbar>
        <GlassNavbarBrand href="#top">Halden</GlassNavbarBrand>
        <GlassNavbarLinks><GlassNavbarLink href="#goods" current>Goods</GlassNavbarLink><GlassNavbarLink href="#said">Voices</GlassNavbarLink></GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassNotificationBell variant="plain" items={news} onItemsChange={setNews} />
          <GlassSheet side="right" open={open} onOpenChange={setOpen}>
            <GlassSheetTrigger asChild><GlassNavbarAction variant="solid">Cart {count || ''}</GlassNavbarAction></GlassSheetTrigger>
            <GlassSheetContent initialFocus="content">
              <GlassSheetTitle>Cart</GlassSheetTitle>
              <GlassSheetBody>
                <GlassShoppingCart variant="bare" title={null} aria-label="Cart" items={items}
                  onQuantityChange={(id, quantity) => { log('q', [id, quantity]); setTimeout(() => setItems((all) => all.map((i) => i.id === id ? { ...i, quantity } : i)), 150) }}
                  onRemove={(id) => new Promise<void>((done) => setTimeout(() => { setItems((all) => all.filter((i) => i.id !== id)); toast('Taken out', { action: { label: 'Undo', onAction: () => log('undo', id) } }); done() }, 300))}
                  adjustments={[{ label: 'Delivery', amount: 4.5 }]}
                  onCheckout={() => new Promise<void>((done) => setTimeout(() => { done(); log('paid', count); setItems([]); setOpen(false); toast.success('Ordered, thank you') }, 900))} />
              </GlassSheetBody>
            </GlassSheetContent>
          </GlassSheet>
        </GlassNavbarActions>
      </GlassNavbar>
      <main id="top" className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-8">
        <section className="grid gap-6 md:grid-cols-2" aria-label="Product">
          <GlassMagnifier className="aspect-[3/2]"><img key={at} src={pic(good.bg, good.fg)} alt={good.title} /></GlassMagnifier>
          <div className="flex flex-col items-start gap-4">
            <h1 className="text-3xl font-semibold">{good.title}</h1>
            <GlassTabs aria-label="Which" size="sm" value={at} onValueChange={setAt} options={GOODS.map((g) => ({ value: g.id, label: g.title.split(' ')[1] }))} />
            <p>Made by hand, one at a time.</p>
            <GlassButton onClick={() => void add(at)}>Add to cart</GlassButton>
            <GlassDialog><GlassDialogTrigger>Look closely</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{good.title}</GlassDialogTitle><GlassMagnifier className="aspect-[3/2]" size="sm"><img src={pic(good.bg, good.fg)} alt={`${good.title}, close`} /></GlassMagnifier></GlassDialogContent></GlassDialog>
          </div>
        </section>
        <section id="goods" className="grid gap-4 sm:grid-cols-3" aria-label="Goods">
          {GOODS.map((g) => <GlassProductCard key={g.id} title={g.title} media={<GlassImage src={pic(g.bg, g.fg)} alt="" />} price={g.price} onAdd={() => add(g.id)} />)}
        </section>
        <section id="said" className="grid gap-4 sm:grid-cols-3" aria-label="Voices">
          <GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" rating={5} trailing="May 2026">The mug fell twice and is still blue.</GlassTestimonial>
          <GlassTestimonial name="Tom Okafor" description="Teacher" rating={4} lines={3}>The lamp is what I read by every evening. I bought one for my mother, then one for my brother, and then a second for myself, since I now read in two rooms and carry nothing about. It gets warm, but not hot, and the switch is where the hand is. I would buy it again.</GlassTestimonial>
          <GlassTestimonial name="Yuki" rating={4.5}>Soft.</GlassTestimonial>
        </section>
        <GlassMarquee aria-label="More voices">{['One', 'Two', 'Three', 'Four'].map((n) => <GlassTestimonial key={n} variant="plate" className="w-64" name={n} rating={5}>Very good, thank you.</GlassTestimonial>)}</GlassMarquee>
      </main>
      <GlassFooter className="mt-auto">
        <GlassFooterBrand href="#top" description="Things for a house, since 2014.">Halden</GlassFooterBrand>
        <GlassFooterLinks>
          <GlassFooterGroup title="Shop"><GlassFooterLink href="#goods" current>Goods</GlassFooterLink><GlassFooterLink href="#said">Voices</GlassFooterLink></GlassFooterGroup>
          <GlassFooterGroup title="Help"><GlassFooterLink href="#delivery">Delivery</GlassFooterLink><GlassFooterLink href="#returns">Returns</GlassFooterLink></GlassFooterGroup>
          <GlassFooterGroup title="Company"><GlassFooterLink href="#about">About us</GlassFooterLink></GlassFooterGroup>
        </GlassFooterLinks>
        <GlassFooterEnd>© 2026 Halden <GlassFooterLink href="#terms">Terms</GlassFooterLink><GlassFooterActions><GlassNativeSelect variant="soft" size="sm" aria-label="Language" className="w-32" options={['English', 'Deutsch'].map((v) => ({ value: v, label: v }))} /></GlassFooterActions></GlassFooterEnd>
      </GlassFooter>
      <GlassToaster side="bottom" />
    </div>
  )
}
