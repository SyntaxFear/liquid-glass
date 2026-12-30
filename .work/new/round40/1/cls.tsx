import { Component, useState } from 'react'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export const PIC = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 300 200"><path fill="#2b7a99" d="M0 0h300v200H0z"/><path stroke="#fff" stroke-width="3" d="M0 50h300M0 100h300M0 150h300M100 0v200M200 0v200"/></svg>')}`
async function openPdf({ src, password }: any) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const tiles = (t: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${(t.x + t.y) % 2 ? '#dfe9d8' : '#e9e4d8'}" d="M0 0h256v256H0z"/><path stroke="#fff" stroke-width="10" d="M0 128h256M128 0v256"/></svg>`)}`
const places = [{ label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' }, { label: 'City Park', lat: 41.712, lng: 44.78 }]
const steps = [{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Say where you start', description: 'So that we know your station.', action: <GlassSoftButton>Go</GlassSoftButton> }]
const cols: any = [{ accessor: 'name', header: 'Trip' }, { accessor: 'planned', header: 'Planned', align: 'end', width: 92 }]
const rows = [{ id: 'a', name: 'Travel', planned: 20, children: [{ id: 'b', name: 'Flights to Lisbon', planned: 12 }] }, { id: 'c', name: 'Food', planned: 4 }]
const ic = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>
const all: any = {
  product: (p: any) => <GlassProductCard title="Enamel mug" media={<GlassImage src={PIC} alt="" />} price={24} originalPrice={32} onAdd={() => {}} {...p} />,
  productglass: (p: any) => <GlassProductCard variant="glass" title="Enamel mug" price={24} onAdd={() => {}} {...p} />,
  steps: (p: any) => <GlassOnboardingChecklist title="Get started" steps={steps} {...p} />,
  funnel: (p: any) => <GlassFunnelChart aria-label="f" data={[{ label: 'Opened the page', value: 12400 }, { label: 'Picked', value: 5180 }, { label: 'Booked', value: 1240 }]} {...p} />,
  eq: (p: any) => <GlassEqualizer aria-label="eq" {...p} />,
  download: (p: any) => <GlassDownloadButton href="/guide.pdf" {...p} />,
  downsoft: (p: any) => <GlassDownloadButton href="/guide.pdf" variant="soft" {...p} />,
  downicon: (p: any) => <GlassDownloadButton href="/guide.pdf" iconOnly {...p} />,
  confetti: (p: any) => <GlassConfetti active={false} {...p}><button>Finish</button></GlassConfetti>,
  watch: (p: any) => <GlassStopwatch defaultLaps={[1000, 2000, 3000]} defaultValue={7000} {...p} />,
  watchplain: (p: any) => <GlassStopwatch variant="plain" {...p} />,
  magnifier: (p: any) => <GlassMagnifier {...p}><img src={PIC} alt="x" /></GlassMagnifier>,
  bento: (p: any) => <GlassBentoGrid {...p}><GlassBentoTile across={2} down={2} title="Trips" /><GlassBentoTile title="A" /><GlassBentoTile title="B" /></GlassBentoGrid>,
  tile: (p: any) => <GlassBentoTile title="Trips" description="Three nights" {...p} />,
  keys: (p: any) => <GlassShortcutRecorder aria-label="k" defaultValue="mod+k" {...p} />,
  map: (p: any) => <GlassMap aria-label="m" tiles={tiles} places={places} {...p} />,
  dock: (p: any) => <GlassDock aria-label="d" {...p}>{['Mail', 'Cal', 'Notes', 'Music', 'Bin'].map((l) => <GlassDockItem key={l} label={l} icon={ic} />)}</GlassDock>,
  tree: (p: any) => <GlassTreeTable aria-label="t" columns={cols} data={rows} defaultExpanded={['a']} {...p} />,
  pdf: (p: any) => <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="p" {...p} />,
}
class Held extends Component<any, any> { state = { bad: '' }; static getDerivedStateFromError(e: any) { return { bad: String(e.message) } } render() { return this.state.bad ? <p data-bad="">{this.state.bad}</p> : this.props.children } }
/** window.cls(className): every part gets it, in five places. */
const boxes: any = { block: 'relative', row: 'relative flex items-center gap-3', col: 'relative flex flex-col gap-3', colstart: 'relative flex flex-col items-start', grid: 'relative grid grid-cols-2 gap-3', reff: 'relative' }
export const All = () => {
  const [[c, w], set] = useState(['', 'block']); (window as any).cls = (c: string, w: string) => set([c, w])
  return <main className="p-4">{Object.entries(all).map(([k, F]: any) => <Held key={k + c + w}><div data-k={k} className={`mb-6 ${boxes[w]}`}><F className={c} data-c="" />{w !== 'block' && <span data-beside="">Beside</span>}</div></Held>)}</main>
}
export const Refs = () => { const [c, set] = useState(''); (window as any).cls = set; return <div data-k="ref" className="relative p-4"><div className={c} data-c="">x</div></div> }
export const None = () => <div className="hidden max-w-md mx-auto w-full max-w-sm w-64 w-1/2 mt-4 mb-8 my-6 p-6 rounded-xl shadow-none text-sm text-lg font-semibold text-neutral-500 bg-white flex-1 grow self-end col-span-2 absolute top-4 right-4 sticky fixed bottom-4 inset-x-4 hidden sm:flex sm:w-80 opacity-50 z-10" />
