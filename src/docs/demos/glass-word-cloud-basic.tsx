import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const words = [
  { label: 'quiet', value: 64 },
  { label: 'breakfast', value: 41, tone: 'orange' as const },
  { label: 'garden', value: 33, tone: 'green' as const },
  { label: 'the view', value: 27 },
  { label: 'friendly', value: 25 },
  { label: 'apricot jam', value: 19, tone: 'orange' as const },
  { label: 'old stairs', value: 14 },
  { label: 'swallows', value: 13, tone: 'green' as const },
  { label: 'linen', value: 12 },
  { label: 'coffee', value: 12, tone: 'orange' as const },
  { label: 'the bells', value: 9 },
  { label: 'fig tree', value: 9, tone: 'green' as const },
  { label: 'slow', value: 8 },
  { label: 'warm bread', value: 7, tone: 'orange' as const },
  { label: 'cool rooms', value: 7 },
  { label: 'bicycles', value: 6 },
  { label: 'lavender', value: 6, tone: 'green' as const },
  { label: 'candles', value: 5 },
  { label: 'the dog', value: 5 },
  { label: 'honey', value: 5, tone: 'orange' as const },
  { label: 'rain', value: 4 },
  { label: 'books', value: 4 },
  { label: 'a long table', value: 4 },
  { label: 'olives', value: 3, tone: 'orange' as const },
  { label: 'roses', value: 3, tone: 'green' as const },
  { label: 'parking', value: 3 },
]

// Point at a word and clear glass goes over it. A word that was said four times as often is twice as tall. The
// colours tell kinds: what there was to eat, and what grows.
export default function Demo() {
  return <GlassWordCloud aria-label="What guests wrote" data={words} format={(n) => `${n} times`} />
}
