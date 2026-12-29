import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassToolbarButton, GlassToolbarGroup } from '@/components/liquid-glass/glass-toolbar'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const say = (x: unknown) => { ((window as any).said ??= []).push(x) }
/** The checkout is a page of the payment service. `hang`: a promise that never ends, as Sign-in Buttons' page tells one to give. */
export const Pay = () => {
  const [items, set] = useState([{ id: 'a', title: 'Blanket', price: 48, quantity: 2 }]), hang = new URLSearchParams(location.search).has('hang')
  return <div className="max-w-md p-4"><GlassShoppingCart items={items} onQuantityChange={(id, quantity) => set((l) => l.map((x) => (x.id === id ? { ...x, quantity } : x)))} onCheckout={async () => { await new Promise((y) => setTimeout(y, 400)); location.assign('index.html?d=c/There'); if (hang) await new Promise(() => {}) }} /></div>
}
export const There = () => <p>Payment page</p>
const flows = [{ from: 'Salary', to: 'Income', value: 4200 }, { from: 'Rent out', to: 'Income', value: 600 }, { from: 'Income', to: 'Home', value: 1700 }, { from: 'Income', to: 'Food', value: 800 }, { from: 'Income', to: 'Savings', value: 1300 }, { from: 'Income', to: 'Taxes and insurance', value: 1000 }, { from: 'Home', to: 'Rent', value: 1300 }, { from: 'Home', to: 'Electricity', value: 400 }]
export const Money = () => { const [n, set] = useState(0); const data = n === 0 ? flows : n === 1 ? flows.map((f, i) => ({ ...f, value: f.value * (i % 2 ? 0.4 : 1) })) : []; return <div className="max-w-2xl p-4">{[0, 1, 2].map((i) => <button key={i} className="me-3" onClick={() => set(i)}>{`m${i}`}</button>)}<GlassSankeyChart aria-label="Money" data={data} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} onActiveChange={say} /></div> }
const hours = Array.from({ length: 12 }, (_, i) => `${i + 8}:00`), week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const days = Array.from({ length: 300 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 5 + i)).toISOString().slice(0, 10), value: (i * 7) % 11 })).filter((_, i) => i % 4)
export const Heat = () => { const [d, set] = useState(1); return <div className="grid max-w-2xl gap-6 p-4"><button onClick={() => set(d + 1)}>next</button><GlassHeatmap aria-label="Visits" rows={week} columns={hours} data={week.map((_, r) => hours.map((_, c) => ((r * 5 + c * 3 * d) % 17) - (d > 2 ? 8 : 0)))} onActiveChange={say} /><GlassHeatmapDays aria-label="Commits" data={days} missing={0} onActiveChange={say} /></div> }
export const Head = () => <main className="mx-auto max-w-3xl scroll-pt-20 px-4"><GlassPageHeader title="A journey through Upper Svaneti" description="Six days on foot." back={<GlassPageHeaderBack href="#t">Trips</GlassPageHeaderBack>} actions={<><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" iconOnly aria-label="More"><Glyph name="dots" /></GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => say('dup')}>Duplicate</GlassMenuItem></GlassMenuContent></GlassMenu><GlassSoftButton size="lg" variant="solid">Book</GlassSoftButton></>}><GlassTabs aria-label="T" options={[{ value: 'a', label: 'Plan' }, { value: 'b', label: 'Costs' }]} /></GlassPageHeader>{Array.from({ length: 30 }, (_, i) => <p key={i} className="my-4 rounded-2xl bg-white p-6 text-black">Day {i}</p>)}</main>
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
export const Pdf = () => { const [pg, set] = useState(1), [src, setSrc] = useState('/guide.pdf'); return <div className="max-w-lg p-3"><button onClick={() => set(1)}>First</button> <button onClick={() => setSrc(src === '/guide.pdf' ? '/no.pdf' : '/guide.pdf')}>Other</button><GlassPdfViewer src={src} load={openPdf} page={pg} onPageChange={(n) => { say(n); set(n) }} aria-label="Guide" actions={<GlassToolbarGroup label="File"><GlassToolbarButton label="Download" icon={<Glyph name="download" />} onSelect={() => say('dl')} /></GlassToolbarGroup>} /></div> }
