import { useState } from 'react'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
const w = (typeof window === 'undefined' ? {} : window) as any
export function rig(C: any, base: any, cases: Record<string, any>) {
  return function Scene() {
    const names = Object.keys(cases)
    const [s, set] = useState({ n: names[0], k: 0 })
    w.H = { names, go: (n: string) => set((x) => ({ ...x, n })), fresh: (n: string) => set((x) => ({ n, k: x.k + 1 })) }
    const { wrap, ...props } = { ...base, ...cases[s.n] }
    return (
      <div data-ground="" className="relative min-h-[600px] p-6">
        <div className="absolute top-10 left-10 h-40 w-56 rounded-full bg-orange-400" /><div className="absolute top-52 left-48 h-56 w-40 bg-sky-500" />
        <div data-above="" className="shrink-0" />
        <div data-box="" className="relative"><C key={s.k} {...props} /></div>
      </div>
    )
  }
}
const noop = () => {}
const Dot = ({ r = 8 }: any) => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r={r} fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const N = ['Mail', 'Music', 'Maps', 'Notes', 'Photos', 'Files', 'Chat', 'Shop', 'News', 'Game', 'Bank', 'Tools', 'Fit', 'Zoo']
function D({ items = N.slice(0, 5), badge = 3, run = ['Mail'], sep = true, ...p }: any) { return <GlassDock aria-label="Apps" {...p}>{items.map((n: string, i: number) => <GlassDockItem key={n} label={n} icon={<Dot r={3 + (n.length % 5) * 1.5} />} color={i % 2 ? '#1763f5' : undefined} badge={i === 1 ? badge : null} running={run.includes(n)} />)}{sep && <GlassDockSeparator />}{sep && <GlassDockItem label="Bin" icon={<Dot r={4} />} />}</GlassDock> }
export const Dock = rig(D, {}, { a: {}, none: { items: [], sep: false }, many: { items: N }, turned: { items: N.slice(0, 5).reverse() }, badge: { badge: 120 }, word: { badge: 'New' }, nobadge: { badge: 0, run: ['Maps', 'Notes'] }, sm: { size: 'sm' }, md: { size: 'md' }, frosted: { surface: 'frosted' }, liquid: { surface: 'liquid' }, nomag: { magnify: false }, wide: { className: 'w-full' } })
export const Equal = rig(GlassEqualizer, { value: [3, -4, 0, 6, 2, -8], onValueChange: noop }, { a: {}, vals: { value: [-3, 4, 9, -6, -2, 8] }, three: { bands: ['Bass', 'Mid', 'Treble'], value: [4, 0, -5] }, ten: { bands: Array.from({ length: 10 }, (_, i) => `${i * 100}`), value: [1, 2, 3, 4, 5, -1, -2, -3, -4, -5] }, range: { min: 0, max: 100, value: [10, 20, 90, 40, 50, 60], unit: '%' }, nocurve: { curve: false }, noval: { showValue: false }, off: { disabled: true }, red: { color: '#ff0000' }, wide: { className: 'w-full h-80' }, ar: { locale: 'ar-EG' }, none: { bands: [], value: [] } })
const JS = `// Greets\nconst name = 'Ana'\nfunction greet(who: string) {\n  return \`Hello \${who}\`\n}\n\nexport const n = 12\n`
export const Code = rig(GlassCodeEditor, { value: JS, onValueChange: noop, lang: 'ts', 'aria-label': 'Code' }, { a: {}, empty: { value: '' }, long: { value: JS.repeat(8) }, json: { lang: 'json', value: '{\n  "a": 1\n}' }, line: { value: 'const a = ' + '"x" + '.repeat(60) }, off: { disabled: true }, ro: { readOnly: true }, tall: { className: 'h-80' } })
const paper = (pages: number, w = 400, h = 560, c = '#dde8ff') => ({ numPages: pages, getPage: async (n: number) => ({ getViewport: ({ scale }: any) => ({ width: w * scale, height: h * scale, scale, transform: [scale, 0, 0, -scale, 0, h * scale] }), render: ({ canvas, viewport }: any) => { const x = canvas.getContext('2d'); x.fillStyle = c; x.fillRect(0, 0, canvas.width, canvas.height); x.fillStyle = '#123'; x.font = `${60 * viewport.scale}px sans-serif`; x.fillText(`Page ${n}`, 40 * viewport.scale, 120 * viewport.scale); for (let i = 0; i < 20; i++) x.fillRect(40 * viewport.scale, (160 + i * 18) * viewport.scale, (200 + (i * 37) % 120) * viewport.scale, 6 * viewport.scale); return { promise: Promise.resolve(), cancel() {} } }, getTextContent: async () => ({ items: [{ str: `Page ${n}`, transform: [60, 0, 0, 60, 40, h - 120], width: 190, fontName: 'f', dir: 'ltr' }], styles: {} }) }) })
const FILES: any = { a: () => paper(5), one: () => paper(1, 560, 300, '#ffe6d0'), big: () => paper(40, 300, 700) }
const load = async ({ src }: any) => { await new Promise((r) => setTimeout(r, 60)); if (src === 'bad') throw new Error('no'); return FILES[src]() as any }
export const Pdf = rig(GlassPdfViewer, { src: 'a', load, className: 'h-[460px]' }, { a: {}, page3: { page: 3 }, zoomp: { zoom: 'page' }, zoom2: { zoom: 1.5 }, one: { src: 'one' }, none: { src: null }, bad: { src: 'bad' }, big: { src: 'big' }, nobar: { controls: false }, short: { className: 'h-64' }, act: { actions: <button type="button">Print</button> }, ar: { locale: 'ar-EG' } })
