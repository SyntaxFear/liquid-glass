import { useState } from 'react'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNotificationCenter, GlassNotificationBell, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { PIC } from './parts'
const things = ['Enamel mug', 'Linen tablecloth for eight people, washed', 'Lamp', 'Oak chair', 'Wool blanket', 'Glass jug']
export const Shop = () => {
  const [kept, keep] = useState<string[]>([]), [cart, add] = useState(0), [sort, setSort] = useState(false), [fail, setFail] = useState(false)
  const list = sort ? [...things].reverse() : things
  return <main className="mx-auto max-w-5xl p-4"><p data-cart="">{cart} in cart</p><button onClick={() => setSort(!sort)}>Sort</button><button onClick={() => setFail(!fail)}>Break</button>
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">{list.map((t, i) => <li key={t} data-t={t}><GlassProductCard className="h-full" title={<h3>{t}</h3>} description={i % 2 ? 'Sea blue, 350 ml' : undefined} href={`#${t.split(' ')[0]}`} media={<GlassImage src={PIC} alt="" />}
      mediaAction={<GlassToggle size="sm" tone="red" icon={<i>♡</i>} aria-label={`Keep ${t}`} pressed={kept.includes(t)} onPressedChange={(on) => keep((k) => on ? [...k, t] : k.filter((x) => x !== t))} />}
      badge={t === 'Lamp' ? '−25%' : undefined} price={t.length * 7.5} originalPrice={t === 'Lamp' ? 40 : undefined} rating={4.2} ratingCount={12} soldOut={t === 'Oak chair'}
      onAdd={async () => { await new Promise((r) => setTimeout(r, 200)); if (fail) throw new Error('no'); add((n) => n + 1) }} /></li>)}</ul></main>
}
export const Lens = () => { const [src, set] = useState(PIC); const [on, setOn] = useState(true); return <main className="mx-auto max-w-3xl p-4"><button onClick={() => set(PIC.replace('2b7a99', 'aa3355'))}>Other</button><button onClick={() => setOn(!on)}>Turn</button>
  <div className="mt-4 grid gap-4 md:grid-cols-2"><GlassMagnifier className="aspect-[3/2] md:aspect-square" disabled={!on}><img src={src} alt="A field" /></GlassMagnifier><GlassMagnifier rest={{ x: 30, y: 40 }} size="sm" className="max-w-sm"><div className="bg-white p-6 text-black"><h2 className="text-lg">Fine print</h2><p>The tenant shall keep the garden in the state in which it was found.</p></div></GlassMagnifier></div><div className="h-[900px]" /></main> }
let n = 0
export const News = () => {
  const [items, set] = useState<GlassNotification[]>([{ id: 'a', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed.', time: Date.now() - 120000 }, { id: 'b', group: 'Mail', title: 'Hollis Grant', time: Date.now() - 1e7 }, { id: 'c', group: 'Mail', title: 'Rail', time: Date.now() - 1e7 }, { id: 'd', group: 'Mail', title: 'Post', time: Date.now() - 1e7 }])
  return <main className="p-4"><header className="flex items-center justify-between rounded-2xl bg-white p-3 dark:bg-[#1c1d20]"><b>Harbour</b><div className="flex gap-2"><GlassNotificationBell className="hidden sm:block" data-b="block" items={items} onItemsChange={set} /><GlassNotificationBell variant="plain" className="hidden sm:block" data-b="plain" items={items} onItemsChange={set} /><GlassNotificationBell data-b="flex" items={items} onItemsChange={set} /></div></header>
    <button onClick={() => set((l) => [{ id: `n${n++}`, group: n % 2 ? 'Mail' : 'Build', title: `New ${n}`, time: Date.now() }, ...l])}>More</button>
    <div className="mt-6 flex flex-col gap-6 md:flex-row"><GlassNotificationCenter items={items} onItemsChange={set} maxVisible={2} /><div className="min-w-0 flex-1"><GlassNotificationCenter variant="bare" items={items} onItemsChange={set} /></div></div></main>
}
