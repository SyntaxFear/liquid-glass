import { useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassShareSheet, GlassShareSheetTrigger, GlassShareSheetContent, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetCopy } from '@/components/liquid-glass/glass-share-sheet'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'

export const paper = (pages: number, text = (n: number) => [`Sheet ${n}`, 'The harbour and the café']): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number) => {
    const [w, h] = [420, 595]
    return {
      getViewport: ({ scale }) => ({ width: w * scale, height: h * scale, transform: [scale, 0, 0, -scale, 0, h * scale] }),
      render: ({ canvas, viewport }: any) => {
        const g = canvas.getContext('2d')!
        g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height); g.scale(viewport.width / w, viewport.width / w); g.fillStyle = '#1c1d20'; g.font = '20px sans-serif'
        text(number).forEach((line, i) => g.fillText(line, 40, 60 + i * 30))
        return { promise: Promise.resolve(), cancel: () => {} }
      },
      getTextContent: async () => { const g = document.createElement('canvas').getContext('2d')!; g.font = '20px sans-serif'; return { items: text(number).map((str, i) => ({ str, transform: [20, 0, 0, 20, 40, h - 60 - i * 30], width: g.measureText(str).width, fontName: 'a', hasEOL: true, dir: 'ltr' })), styles: { a: { ascent: 0.9 } } } },
      getAnnotations: async () => [],
    }
  },
  loadingTask: { destroy: () => {} },
})
const load = async () => paper(6)
const I = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
const rows = [{ m: 'Taste', a: 9, b: 7 }, { m: 'Ease of cleaning', a: 6, b: 8 }, { m: 'Price', a: 7, b: 9 }, { m: 'Noise in the kitchen', a: 4, b: 6 }, { m: 'Speed', a: 8, b: 5 }]
export const C: Record<string, (c?: string) => ReactNode> = {
  follow: (c = '') => <><GlassFollowButton aria-label="Follow Ana" className={c} /> <GlassFollowButton defaultPressed variant="soft" className={c} /> <GlassFollowButton iconOnly className={c} /></>,
  share: (c = '') => <GlassShareSheet defaultOpen><GlassShareSheetTrigger className={c}>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="/walks/harbour"><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana Beridze" shape="circle" /><GlassShareSheetTarget label="Mateo Silva" shape="circle" /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction icon={<I />} label="Print" /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>,
  stack: (c = '') => <GlassCardStack aria-label="Tips" className={`h-56 w-72 ${c}`}><p>Tip one: salt the water.</p><p>Tip two: rest the dough for an hour.</p><p>Tip three</p></GlassCardStack>,
  pdf: (c = '') => <GlassPdfViewer src="a" load={load} aria-label="Guide" className={`h-96 ${c}`} />,
  eq: (c = '') => <GlassEqualizer aria-label="Sound" defaultValue={[3, 5, -2, 0, 4, -6]} className={c} />,
  radar: (c = '') => <GlassRadarChart aria-label="Machines" data={rows} x="m" series={[{ key: 'a', label: 'Old one' }, { key: 'b', label: 'New one' }]} max={10} defaultActive={1} className={`max-w-md ${c}`} />,
  transfer: (c = '') => <GlassTransferList aria-label="Room" filterable options={[{ value: 'tea', label: 'Tea' }, { value: 'coffee', label: 'Coffee', description: 'From Ethiopia' }, { value: 'mic', label: 'Microphone' }, { value: 'b', label: 'Whiteboard' }]} defaultValue={['tea']} className={`max-w-2xl ${c}`} />,
  testimonial: (c = '') => <GlassTestimonial name="Ana Beridze" description="Runs a bakery" rating={5} trailing="May 2026" href="https://example.com" lines={2} className={`w-96 ${c}`}>We were open again by noon, and the ovens had not even gone cold. Nobody who came in for bread that morning knew that there had been a flood in the night before.</GlassTestimonial>,
  plate: (c = '') => <GlassTestimonial variant="plate" name="Hana Mori" rating={4} className={`w-96 ${c}`}>It simply works.</GlassTestimonial>,
  radial: (c = '') => <div className="p-28"><GlassRadialMenu label="Insert" defaultOpen className={c} items={[{ label: 'Photo', icon: <I /> }, { label: 'Note', icon: <I /> }, { label: 'Place', icon: <I /> }, { label: 'File', icon: <I /> }]} /></div>,
  battery: (c = '') => <><GlassBattery value={64} label="Headphones" className={c} /> <GlassBattery value={12} size="md" aria-label="x" className={c} /> <GlassBattery value={64} size="lg" label="Left earbud" charging className={c} /></>,
  gauge: (c = '') => <><GlassGauge value={1234567} max={2000000} label="Visitors" showRange zones={[{ from: 0, label: 'Low', tone: 'green' }, { from: 1000000, label: 'High', tone: 'red' }]} className={c} /> <GlassGauge value={72} size="lg" format={{ style: 'unit', unit: 'celsius' }} label="Boiler" className={c} /> <GlassGauge value={48} size="sm" aria-label="x" className={c} /> <GlassGauge value={null} aria-label="none" className={c} /></>,
  clock: (c = '') => <><GlassAnalogClock at="2026-10-16T09:10Z" timeZone="UTC" label="Tbilisi" className={c} /> <GlassAnalogClock at="x" size="md" label="None" className={c} /></>,
  top: (c = '') => <div className="relative"><div className="h-60 overflow-y-auto" data-long=""><div className="h-[2000px]">Long</div></div><GlassBackToTop extended showProgress after={100} className={`absolute ${c}`} /></div>,
  progress: (c = '') => <div className="relative"><div className="h-60 overflow-y-auto" data-long=""><div className="h-[2000px]">Long</div></div><GlassScrollProgress className={`absolute ${c}`} /></div>,
  cookie: (c = '') => <GlassCookieConsent storageKey={'k' + Math.random()} categories={[{ id: 'n', label: 'Necessary', description: 'Your basket', required: true }, { id: 's', label: 'Statistics', description: 'Which pages are read' }]} policy={<a href="/privacy">Privacy</a>} />,
}
export const Stage = () => {
  const [s, set] = useState({ c: '', outer: '', own: '', css: '' })
  if (typeof window !== 'undefined') (window as any).put = (c: string, outer = '', own = '', css = '') => { flushSync(() => set({ c: '', outer, own, css })); flushSync(() => set({ c, outer, own, css })) }
  return <><style>{s.css}</style><div data-hand="" className={s.outer}>{s.c && C[s.c](s.own)}</div></>
}
/* text-right text-justify italic underline line-through tracking-widest break-all leading-loose text-3xl whitespace-pre select-none pointer-events-none pointer-events-auto cursor-pointer opacity-80 scale-95 rotate-1 will-change-transform overflow-hidden rounded-3xl isolate */
export const Words = () => <p hidden className="text-right text-justify italic underline line-through tracking-widest break-all leading-loose text-3xl whitespace-pre select-none pointer-events-none pointer-events-auto cursor-pointer opacity-80 scale-95 rotate-1 will-change-transform overflow-hidden rounded-3xl isolate font-black font-bold font-medium font-semibold uppercase capitalize tracking-wide tracking-wider tracking-tight" />
import { GlassProse } from '@/components/liquid-glass/glass-typography'
export const Scene = () => <div><div data-in="plain">{(['testimonial', 'plate', 'battery', 'gauge', 'clock', 'follow', 'radar', 'stack', 'transfer', 'eq'] as const).map((k) => <section key={k} data-k={k}>{C[k]()}</section>)}</div><GlassProse data-in="prose">{(['testimonial', 'plate', 'battery', 'gauge', 'clock', 'follow', 'radar', 'stack', 'transfer', 'eq'] as const).map((k) => <section key={k} data-k={k}>{C[k]()}</section>)}</GlassProse></div>
