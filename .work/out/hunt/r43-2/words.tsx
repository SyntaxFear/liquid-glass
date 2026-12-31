import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
const P = GlassProductCard as any
export const Shop = () => <P title="Becher" price={24} currency="EUR" locale="de" rating={4.5} ratingCount={12} ratingLabel={(v: number, of: number) => `${v} von ${of} Sternen`} countLabel={(n: number) => `${n} Bewertungen`} onAdd={() => {}} />
