import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const log = (s: any) => ((window as any).said ??= []).push(typeof s === 'string' ? s : JSON.stringify(s))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export function Cart() {
  const [items, setItems] = useState([
    { id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 },
    { id: 'lamp', title: 'Reading lamp', price: 89.5, quantity: 1, max: 3 },
  ])
  return <GlassShoppingCart
    items={items}
    onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
    onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
    adjustments={[{ label: 'Delivery', amount: 4.5 }]}
    onCheckout={() => log(items)}
  />
}
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="500"><rect width="300" height="500" fill="${c}"/><circle cx="150" cy="200" r="80" fill="white"/></svg>`)}`
export function Shop() {
  const [items, setItems] = useState<any[]>([
    { id: 'mug', title: 'Enamel mug', description: 'Blue, 350 ml', media: <img alt="" src={pic('teal')} />, price: 24, originalPrice: 30, quantity: 2, href: '#mug' },
    { id: 'gone', title: 'Old chair', price: 400, quantity: 1, soldOut: true },
    { id: 'lamp', title: 'Reading lamp', price: 8.5, quantity: 1, min: 1, max: 3 },
    { id: 'gift', title: 'Card', price: null },
  ])
  const [off, setOff] = useState(0); const n = { c: 0 }
  const [tries, setTries] = useState(0)
  return <GlassShoppingCart className="max-w-md" items={items} currency="EUR"
    onQuantityChange={(id, quantity) => { log(id + quantity); setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item))) }}
    onRemove={async (id) => { log('rm ' + id); await wait(500); setItems((all) => all.filter((item) => item.id !== id)) }}
    adjustments={[{ label: 'Delivery', amount: 'Free' }, { label: 'Tax', amount: null }, ...(off ? [{ label: 'Spring', amount: -off }] : [])]}
    onCheckout={async () => { log('pay'); setTries(tries + 1); await wait(600); if (!tries) { throw new Error('no') } setItems([]) }}
    empty={<p>All yours</p>} labels={{ success: 'Paid' }}>
    <GlassButton onClick={() => setOff(500)}>Code</GlassButton>
  </GlassShoppingCart>
}
export function Summary() { return <GlassShoppingCart className="max-h-72 max-w-sm" title={null} aria-label="Order" locale="de" items={Array.from({ length: 9 }, (_, i) => ({ id: 'i' + i, title: 'Ding ' + i, price: 1234.5, quantity: i + 1 }))} actions={<a href="#x">Weiter</a>} /> }
export function Stories() {
  return <GlassStoryViewer duration={1.5}
    people={[
      { id: 'ana', name: 'Ana', src: pic('tomato'), stories: [
        { id: '1', src: pic('steelblue'), alt: 'A boat in a bay', caption: 'Batumi, in the evening', when: '2h' },
        { id: '2', src: pic('orange'), alt: 'A walk by the sea', duration: 3 },
        { id: '3', src: pic('green'), alt: 'Seen', seen: true } ] },
      { id: 'none', name: 'Nobody', stories: [] },
      { id: 'bo', name: 'Bo', stories: [{ id: 'b1', src: pic('purple'), alt: 'Bo one', seen: true }, { id: 'b2', src: pic('black'), alt: 'Bo two' }] },
      { id: 'cy', name: 'Cy', stories: [{ id: 'c1', src: '/404.jpg', alt: 'Cy one', duration: Infinity }] },
    ]}
    onSeen={(story, person) => log(person.id + story.id)} onPersonChange={(id) => log('P' + id)} onOpenChange={(o, d) => log('O' + o + d.reason)}
  />
}
export function Reply() {
  const [open, set] = useState(false)
  return <><GlassButton onClick={() => set(true)}>See</GlassButton><GlassStoryViewer row={false} open={open} onOpenChange={set} defaultPerson="b" duration={2} actions={(person, story) => <GlassInput aria-label={'To ' + person.name + story.id} className="flex-1" />} people={['a', 'b', 'c'].map((id) => ({ id, name: id.toUpperCase(), stories: [{ id: '1', src: pic('navy'), alt: id + '1' }, { id: '2', src: pic('maroon'), alt: id + '2' }] }))} onSeen={(s, p) => log(p.id + s.id)} /></>
}
export function Need() { return <form onSubmit={(e) => { e.preventDefault(); log('sent') }}><GlassField name="t"><GlassFieldLabel>T</GlassFieldLabel><GlassTransferList required options={[{ value: 'a', label: 'Aa' }]} /><GlassFieldError match="valueMissing">Take one</GlassFieldError></GlassField><GlassButton type="submit">Send</GlassButton></form> }
