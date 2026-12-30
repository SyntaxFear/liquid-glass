// What round 34 changed: `holds` in Map and PDF Viewer, the line that stays in a column
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
const doc: any = { numPages: 2, getPage: async () => ({ getViewport: ({ scale }: any) => ({ width: 300 * scale, height: 400 * scale, transform: [scale, 0, 0, -scale, 0, 400 * scale] }), render: () => ({ promise: Promise.resolve(), cancel() {} }), getTextContent: async () => ({ items: [], styles: {} }) }) }
const load = async () => doc
const T = 'Words that stand beside it and go on for a while. '.repeat(12)
const P = ({ c = '', k }: { c?: string; k: string }) => (k === 'map' ? <GlassMap data-k="" className={c} places={[{ label: 'A', lat: 1, lng: 1 }]} /> : <GlassPdfViewer data-k="" src="x" load={load} className={c} />)
const All = ({ k }: { k: string }) => <main className="p-4">
  <div data-l="column" className="flex h-60 flex-col gap-4 overflow-y-auto"><P k={k} /><p>{T}</p></div>
  <div data-l="flex-1 in a column" className="flex h-[700px] flex-col gap-4"><p>{T}</p><P k={k} c="flex-1" /></div>
  <div data-l="min-h-0 flex-1" className="flex h-60 flex-col gap-4"><p>Head</p><P k={k} c="min-h-0 flex-1" /></div>
  <div data-l="h-full" className="h-72"><P k={k} c="h-full" /></div>
  <div data-l="grid row" className="grid h-60 grid-rows-[auto_1fr]"><p>Head</p><P k={k} c="h-full" /></div>
  <div data-l="aspect" className="flex h-60 flex-col overflow-y-auto"><P k={k} c="aspect-square w-60" /><p>{T}</p></div>
  <div data-l="max-h" className="flex flex-col"><P k={k} c="max-h-48" /></div>
  <div data-l="sm:h" className="flex h-60 flex-col overflow-y-auto"><P k={k} c="h-40 sm:h-48" /><p>{T}{T}{T}</p></div>
  <div data-l="md:h" className="h-60"><P k={k} c="md:h-96" /></div>
  <GlassAccordion defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>Where</GlassAccordionTrigger><GlassAccordionContent><div data-l="accordion"><P k={k} /></div></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
  <div data-l="sticky" className="flex items-start gap-4"><p>{T}</p><P k={k} c="sticky top-0 w-40 shrink-0" /></div></main>
export const Map1 = () => <All k="map" />
export const Pdf = () => <All k="pdf" />
