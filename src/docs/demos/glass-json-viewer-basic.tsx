import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'

const response = {
  id: 4120,
  status: 'paid',
  gift: false,
  placedAt: '2026-10-16T09:24:00Z',
  customer: { name: 'Ana Beridze', email: 'ana@example.com', phone: null, address: { street: '12 Rustaveli Ave', city: 'Tbilisi', zip: '0108' } },
  items: [
    { sku: 'LAMP-02', name: 'Paper lamp', price: 48.5, quantity: 2 },
    { sku: 'RUG-11', name: 'Wool rug, small', price: 120, quantity: 1 },
  ],
  tags: ['first order', 'fragile'],
  note: 'Please ring twice, the bell is quiet.',
}

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press "items": the rows under it make room and what is in it comes in. Point at a row and a button at its end
// copies that alone; the one beside the name copies all of it.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassJsonViewer title="order.json" data={response} className="max-h-112 w-full max-w-md" />
    </div>
  )
}
