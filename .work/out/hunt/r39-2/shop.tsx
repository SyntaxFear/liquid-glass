import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon } from '@hugeicons/core-free-icons'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const pic = (c: string, d: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="${c}" d="M0 0h200v200H0z"/><circle cx="100" cy="100" r="60" fill="${d}"/><path fill="#fff" d="M54 96h84v14H54z"/></svg>`)}`
const ALL = [
  { id: 'mug', name: 'Enamel mug', kind: 'kitchen', price: 24, was: 32, left: 3, src: pic('#f3c9a5', '#2b7a99') },
  { id: 'pan', name: 'Iron pan', kind: 'kitchen', price: 61.5, left: 1, src: pic('#cbd5e1', '#111827') },
  { id: 'lamp', name: 'Storm lamp', kind: 'camp', price: 48, left: 0, src: pic('#1e293b', '#fbbf24') },
  { id: 'rope', name: 'Climbing rope', kind: 'camp', price: 89, left: 9, src: pic('#fde68a', '#dc2626') },
]
const TIPS = [['Pack the tent last', 'It is the first thing you want when it rains.'], ['Eat before you are hungry', 'A handful of nuts every hour.'], ['Turn back at two', 'Whatever the top looks like by then.'], ['Dry one pair of socks', 'Keep them in the sleeping bag.']]
const Q = JSON.parse(new URLSearchParams(location.search).get('s') ?? '{}')
const CATS = [{ id: 'necessary', label: 'Necessary', description: 'Your basket.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read.' }, { id: 'maps', label: 'Maps', description: 'The map of the harbour.' }]
const useStream = () => {
  const [stream, set] = useState<MediaStream>()
  const on = useRef(false)
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!; const draw = () => { x.fillStyle = '#6b5a4a'; x.fillRect(0, 0, 960, 720); x.fillStyle = '#fff'; x.fillRect(360, 240, 240, 240) }; draw(); set(c.captureStream()); const t = setInterval(draw, 60); return () => clearInterval(t) }, [])
  ;(window as any).hold = (v: boolean) => (on.current = v)
  const detector: GlassBarcodeDetector = { detect: async () => (on.current ? [{ rawValue: (window as any).code ?? 'rope', format: 'qr_code', boundingBox: { x: 360, y: 240, width: 240, height: 240 } }] : []) }
  return { stream, detector }
}
export const Shop = () => {
  const [items, setItems] = useState<typeof ALL>([])
  const [basket, setBasket] = useState<string[]>(Q.basket ?? [])
  const [kept, setKept] = useState<string[]>(Q.kept ?? [])
  const [kind, setKind] = useState<string>(Q.kind ?? 'all')
  const [scan, setScan] = useState(false)
  const [read, setRead] = useState<string>(Q.read ?? '')
  const [tip, setTip] = useState<number>(Q.tip ?? 0)
  const [ground, setGround] = useState<string>(Q.ground ?? 'a')
  const { choice, ask, forget } = useCookieConsent()
  const { stream, detector } = useStream()
  useEffect(() => { const t = setTimeout(() => setItems(ALL), 600); return () => clearTimeout(t) }, [])
  const shown = items.filter((i) => kind === 'all' || (kind === 'kept' ? kept.includes(i.id) : i.kind === kind))
  const total = basket.reduce((s, id) => s + (items.find((i) => i.id === id)?.price ?? 0), 0)
  const add = (id: string) => new Promise<void>((r) => setTimeout(() => { setBasket((b) => [...b, id]); r() }, 500))
  return (
    <div className="relative isolate min-h-screen p-4 sm:p-6" style={{ background: ground === 'a' ? 'linear-gradient(120deg,#ffd6a5,#a0c4ff 60%,#bdb2ff)' : 'linear-gradient(200deg,#134e4a,#7c2d12)' }}>
      <header className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-xl font-semibold">Harbour shop</h1>
        <p data-basket role="status">Basket: {basket.length} · {total.toFixed(2)}</p>
        {basket.length > 0 && <GlassButton size="sm" onClick={() => setBasket([])}>Empty it</GlassButton>}
        <GlassButton size="sm" onClick={ask}>Cookies</GlassButton>
        <GlassButton size="sm" onClick={() => setGround(ground === 'a' ? 'b' : 'a')}>Ground</GlassButton>
        {!!kept.length && <b data-kept>{kept.length} kept</b>}
      </header>
      <GlassTabs aria-label="Kind" size="sm" value={kind} onValueChange={setKind} options={[{ value: 'all', label: 'All' }, { value: 'kitchen', label: 'Kitchen' }, { value: 'camp', label: 'Camp' }, { value: 'kept', label: 'Kept' }]} />
      <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        {shown.map((i) => { const gone = i.left - basket.filter((b) => b === i.id).length <= 0; return (
          <li key={i.id}><GlassProductCard title={<h3>{i.name}</h3>} href={`#${i.id}`} price={i.price} originalPrice={i.was} currency="EUR" rating={4.4} ratingCount={12} soldOut={gone} badge={i.was ? 'Sale' : undefined}
            media={<GlassImage src={i.src} alt="" placeholder="#ccc" />} onAdd={() => add(i.id)}
            mediaAction={<GlassToggle size="sm" tone="red" icon={<HugeiconsIcon icon={FavouriteIcon} />} aria-label={`Keep ${i.name}`} pressed={kept.includes(i.id)} onPressedChange={(on) => setKept((k) => (on ? [...k, i.id] : k.filter((x) => x !== i.id)))} />} /></li>) })}
      </ul>
      {!shown.length && <p data-none>Nothing here</p>}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section>
          <h2 className="mb-2 font-semibold">Tips</h2>
          <GlassCardStack aria-label="Tips" className="max-w-72" value={tip} onValueChange={setTip}>
            {TIPS.map(([t, x]) => <article key={t} className="flex h-28 flex-col gap-2"><h3 className="font-semibold">{t}</h3><p className="text-sm">{x}</p></article>)}
          </GlassCardStack>
          <p data-tip>Tip {tip + 1}: {TIPS[tip]![0]}</p>
        </section>
        <section className="max-w-md">
          <h2 className="mb-2 font-semibold">Scan a label</h2>
          <GlassBarcodeScanner active={scan} onActiveChange={setScan} stream={stream} detector={detector} onScan={({ value }) => { setRead(value); if (ALL.some((a) => a.id === value)) add(value) }} />
          <p data-read>{read ? `Read: ${read}` : 'Nothing read'}</p>
        </section>
      </div>
      <p data-choice>{choice ? JSON.stringify(choice) : 'none'}</p>
      <GlassCookieConsent categories={CATS} policy={<a href="#p">Read more</a>} />
      <button data-forget onClick={forget}>forget</button>
    </div>
  )
}
