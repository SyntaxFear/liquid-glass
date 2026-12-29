import { useState } from 'react'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { Spots, InDialog, InSheet, Corner } from './kit'
const IMG = <img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Cpath fill='teal' d='M0 0h9v9H0z'/%3E%3C/svg%3E" />
const T: any = { de: ['Kaffeevollautomatenreinigungstabletten', 'Sechzig Stück, für alle gängigen Maschinen', 'In den Einkaufswagen legen', 'Ausverkauft', 'Versandkostenfrei', 'EUR'], ka: ['საკითხავი ნათურა მომინანქრებული', 'თითბერი და სელი, ხელნაკეთი', 'კალათაში დამატება', 'გაყიდულია', 'ახალი ჩამოსული', 'GEL'], ar: ['مصباح للقراءة', 'نحاس وكتان', 'أضف إلى السلة', 'نفد', 'جديد', 'AED'] }
const F = ({ cls, id }: { cls: string; id: string }) => { const t = T[document.documentElement.lang] ?? T.de; return <GlassProductCard className={cls} title={t[0]} description={t[1]} media={IMG} ratio={id === 'full' || id === 'tab' || id === 'photo' ? 4 : 1} badge={t[4]} mediaAction={<GlassToggle size="sm" icon={<Glyph name="check" />} aria-label="keep" />} price={12499.5} originalPrice={14990} currency={t[5]} rating={4.6} ratingCount={12800} addLabel={t[2]} soldOutLabel={t[3]} soldOut={id === 'h2'} onAdd={() => {}} variant={id === 'photo' ? 'glass' : 'plain'} href="#x" /> }
const mk = (cls: string, id: string) => <F key={id} cls={cls} id={id} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={(c, i) => <div className="max-w-56">{mk(c, i)}</div>} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={(c, i) => <div className="w-56">{mk('w-full', i)}</div>} />
// A wish list: the price is fetched late, stock is told by the server at the press, the last one sells out while it is asked for, filters take the card away meanwhile.
export const Prog = () => {
  const [stock, setStock] = useState<Record<string, number>>({ a: 1, b: 5, c: 2 }); const [log, setLog] = useState<string[]>([]); const [only, setOnly] = useState(false); const [price, setPrice] = useState<number | null>(null)
  const add = (id: string) => new Promise<void | false>((r, no) => setTimeout(() => { if (id === 'b') return r(false); setStock((s) => ({ ...s, [id]: s[id] - 1 })); setLog((l) => [...l, id]); r() }, 250))
  return <main className="p-4"><button onClick={() => setOnly(!only)}>filter</button><button onClick={() => setPrice(19.9)}>price</button><ul className="grid max-w-xl grid-cols-3 gap-3">{['a', 'b', 'c'].filter((x) => !only || x !== 'c').map((x) => <li key={x} className="flex"><GlassProductCard title={`Thing ${x}`} href={`#${x}`} media={IMG} price={price} soldOut={!stock[x]} onAdd={() => add(x)} /></li>)}</ul><output>{log.join()}</output></main>
}
