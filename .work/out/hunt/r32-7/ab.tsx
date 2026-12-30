import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
const I = [{ id: 'a', title: 'Mug', price: 4, quantity: 1 }]
const no = (name: string) => () => new Promise((_, n) => setTimeout(() => n(name === 'AbortError' ? new DOMException('left', name) : new Error('x')), 400))
export const L = () => <main className="grid gap-4 p-4"><div id="a"><GlassShoppingCart items={I} onCheckout={no('AbortError')} /></div><div id="b"><GlassShoppingCart items={I} onCheckout={no('Error')} /></div></main>
