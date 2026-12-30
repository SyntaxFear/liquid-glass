import { Activity, useEffect, useState } from 'react'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
const w = (typeof window === 'undefined' ? {} : window) as any
/** A shop whose routes are kept while they are hidden (React's Activity; Next's cacheComponents does it for every route) */
export function Shop() {
  const [at, go] = useState('shop'); useEffect(() => { w.go = go }, [])
  return <main><nav><button onClick={() => go('shop')}>Shop</button><button onClick={() => go('cart')}>Cart</button></nav>
    <Activity mode={at === 'shop' ? 'visible' : 'hidden'}><div style={{ width: 240 }}><GlassProductCard title="Teapot" price={24} onAdd={() => { w.n = (w.n ?? 0) + 1; return new Promise((y) => setTimeout(y, w.wait ?? 600)) }} /></div></Activity>
    {at === 'cart' && <p>In the cart: {w.n ?? 0}</p>}</main>
}
/** Every workspace is a page of its own: the switcher goes there */
const all = ['Acme', 'Beta', 'Corp'].map((name) => ({ value: name, name }))
const Page = ({ held, plain }: { held?: boolean; plain?: boolean }) => <GlassWorkspaceSwitcher workspaces={all} {...(held ? { value: 'Acme' } : { defaultValue: 'Acme' })} onValueChange={(v) => { (w.to ??= []).push(v); return plain ? undefined : new Promise(() => {}) }} />
export const Held = () => <Page held />
export const Own = () => <Page />
