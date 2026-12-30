import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import Mag from '@/docs/demos/glass-magnifier-basic'
import Map from '@/docs/demos/glass-map-basic'
import Prod from '@/docs/demos/glass-product-card-glass'
import Bento from '@/docs/demos/glass-bento-grid-glass'
import Funnel from '@/docs/demos/glass-funnel-chart-basic'
import Tree from '@/docs/demos/glass-tree-table-basic'
import Steps from '@/docs/demos/glass-onboarding-checklist-corner'
import Pdf from '@/docs/demos/glass-pdf-viewer-basic'
import { GlassMap } from '@/components/liquid-glass/glass-map'
const ic = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
export const Phone = () => <main className="flex min-h-[760px] flex-col gap-4 p-4 pb-28" style={{ background: 'linear-gradient(135deg,#0f3d86,#8e4ec6)' }}>
  <GlassStopwatch className="max-w-md" />
  <GlassEqualizer aria-label="Equalizer" className="max-w-md" defaultValue={[12, 3, -12, 0, 1, 12]} />
  <GlassShortcutRecorder aria-label="Search" className="max-w-md" bare />
  <GlassDownloadButton href="/guide.pdf" className="self-start" />
  <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-md">{Array.from({ length: 9 }, (_, i) => <GlassDockItem key={i} label={`App ${i + 1}`} icon={ic} badge={i} running={i === 8} />)}</GlassDock>
</main>
export const Two = () => <main className="flex flex-col gap-5 p-4"><Mag /><Map /><Funnel /></main>
export const Three = () => <main className="flex flex-col gap-5 p-4"><Prod /><Bento /><Tree /></main>
export const Four = () => <main className="flex flex-col gap-5 p-4"><Steps /><Pdf /></main>
export const Full = () => <main className="relative h-[600px]"><GlassMap aria-label="m" className="absolute inset-0 rounded-none" /><p data-over="" className="absolute top-4 left-4">Over it</p></main>
