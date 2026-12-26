import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'

/** Flat pictures where you would have photos. */
const draw = (ground: string, shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="${ground}" d="M0 0h200v200H0z"/>${shapes}</svg>`)}`

const products = [
  { id: 'lamp', title: 'Reading lamp', description: 'Brass and linen', price: 89, src: draw('#e6dcf2', '<path fill="#5b3f86" d="M66 60h68l18 50H48z"/><path fill="#c9a24b" d="M96 110h8v42h-8zm-24 42h56v9H72z"/>'), alt: 'A lamp with a purple shade' },
  { id: 'bowl', title: 'Salad bowl', description: 'Olive wood, 26 cm', price: 42, originalPrice: 56, badge: '−25%', src: draw('#f4dcc4', '<path fill="#8a5a34" d="M36 88h128a64 58 0 0 1-128 0z"/><path fill="#6f4526" d="M36 88h128v8H36z"/><circle cx="82" cy="80" r="15" fill="#5fa35a"/><circle cx="112" cy="76" r="18" fill="#7cbc6c"/>'), alt: 'A wooden bowl with leaves in it' },
  { id: 'radio', title: 'Kitchen radio', description: 'Runs for thirty hours', price: 129.5, src: draw('#cde0ee', '<path fill="none" stroke="#33475b" stroke-width="5" d="m132 70 22-34"/><rect x="38" y="70" width="124" height="78" rx="16" fill="#e4573d"/><circle cx="78" cy="109" r="24" fill="#fdf6ea"/><path fill="#fdf6ea" d="M116 92h32v8h-32zm0 16h32v8h-32z"/>'), alt: 'A small red radio', soldOut: true },
]

// Three in a row are as tall as the tallest of them, so their prices and buttons stand in one line. The
// last one is sold out: its picture says it, and its button cannot be pressed.
export default function Demo() {
  return (
    <ul className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
      {products.map(({ id, src, alt, ...product }) => (
        <li key={id} className="flex">
          <GlassProductCard {...product} href={`#${id}`} media={<GlassImage src={src} alt={alt} />} onAdd={() => {}} />
        </li>
      ))}
    </ul>
  )
}
