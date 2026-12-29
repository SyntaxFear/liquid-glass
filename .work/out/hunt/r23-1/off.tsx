import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
export * from './tick'
const w = (typeof window === 'undefined' ? {} : window) as any
export const FlipSelect = () => <GlassFlipCard aria-label="f" defaultFlipped className="h-60 w-72 p-5" front="a" onFlippedChange={() => { w.n = (w.n ?? 0) + 1 }} back={<GlassSelect label="Unit" options={[{ value: 'c', label: 'Celsius' }, { value: 'f', label: 'Fahrenheit' }]} defaultValue="c" />} />
