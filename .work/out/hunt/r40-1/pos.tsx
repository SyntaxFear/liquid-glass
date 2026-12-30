import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const L = (p: any) => <>
  <div data-k="map"><GlassMap {...p} /></div><div data-k="pdf"><GlassPdfViewer src={null} load={(() => {}) as any} {...p} /></div><div data-k="mag"><GlassMagnifier {...p}><div className="h-20 bg-red-300" /></GlassMagnifier></div>
  <div data-k="product"><GlassProductCard title="Mug" price={3} {...p} /></div><div data-k="productglass"><GlassProductCard variant="glass" title="Mug" price={3} {...p} /></div><div data-k="funnel"><GlassFunnelChart data={[{ label: 'a', value: 3 }, { label: 'b', value: 1 }]} {...p} /></div><div data-k="keys"><GlassShortcutRecorder aria-label="k" {...p} /></div><div data-k="input"><GlassInput aria-label="i" {...p} /></div></>
export const Corner = () => <main className="relative h-[700px]"><L className="absolute top-4 right-4 w-64" /></main>
export const Fixed = () => <main className="relative h-[700px]"><L className="fixed bottom-4 left-4 w-64" /></main>
export const Rest = () => <main className="relative h-[700px]"><L className="w-64" /></main>
export const Fill = () => <main className="relative h-[700px]"><div data-k="map"><GlassMap className="absolute inset-0 rounded-none" /></div><div data-k="pdf"><GlassPdfViewer src={null} load={(() => {}) as any} className="absolute inset-0" /></div></main>
