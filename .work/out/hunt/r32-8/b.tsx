import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassMap, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
const w = (typeof window === 'undefined' ? {} : window) as any
const say = (...a: unknown[]) => void (w.log ??= []).push(a.join(' '))
const count = (_: string) => {}
/** A document that is made here: as many sheets as one likes, of any size, and it says what is asked of it. */
const paper = (pages: number, { size = () => [420, 595], text = (n: number) => [`Sheet ${n}`, 'The harbour and the café'], wait = 0 }: { size?: (n: number) => number[]; text?: (n: number) => string[]; wait?: number } = {}): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number) => {
    const [w, h] = size(number)
    return {
      getViewport: ({ scale }) => ({ width: w * scale, height: h * scale, transform: [scale, 0, 0, -scale, 0, h * scale] }),
      render: ({ canvas, viewport }: { canvas: HTMLCanvasElement; viewport: { width: number } }) => {
        let stop = (_: Error) => {}
        const promise = new Promise((done, fail) => {
          stop = fail
          setTimeout(() => {
            const g = canvas.getContext('2d')!
            g.fillStyle = '#fff'
            g.fillRect(0, 0, canvas.width, canvas.height)
            g.scale(viewport.width / w, viewport.width / w)
            g.fillStyle = '#1c1d20'
            g.font = '20px sans-serif'
            text(number).forEach((line, i) => g.fillText(line, 40, 60 + i * 30))
            count('drawn')
            done(null)
          }, wait)
        })
        return { promise, cancel: () => (count('cancelled'), stop(Object.assign(new Error('cancelled'), { name: 'RenderingCancelledException' }))) }
      },
      getTextContent: async () => (count('read'), { items: text(number).map((str, i) => ({ str, transform: [20, 0, 0, 20, 40, h - 60 - i * 30], width: str.length * 11, fontName: 'a', hasEOL: true, dir: /[֐-ࣿ]/.test(str) ? 'rtl' : 'ltr' })), styles: { a: { ascent: 0.9 } } }),
      getAnnotations: async () => [
        { subtype: 'Link', rect: [40, h - 66, 140, h - 40], dest: [{ num: pages }, { name: 'XYZ' }, 0, 300, null] },
        { subtype: 'Link', rect: [40, h - 96, 140, h - 70], url: 'https://example.com/' },
        { subtype: 'Link', rect: [40, 0, 140, 20], url: 'javascript:alert(1)' },
      ],
    }
  },
  getPageIndex: async (ref) => ref.num - 1,
  loadingTask: { destroy: () => void count('destroyed') },
})

const docs: Record<string, GlassPdfDocument> = { lease: paper(4), slides: paper(3, { size: () => [595, 200] }), bill: paper(1), long: paper(40) }
const load = async ({ src }: any) => { await new Promise((r) => setTimeout(r, 120)); if (src === "bad") throw new Error("no"); return docs[src as string] }
/** The zoom of a map on a slider of the page. */
export const Zoom = () => { const [v, setV] = useState<GlassMapView>({ lat: 41.7, lng: 44.8, zoom: 10 }); return <main className="flex flex-col gap-4 p-4"><GlassMap aria-label="M" value={v} onValueChange={setV} cluster={false} places={[{ id: 'a', label: 'A', lat: 41.7, lng: 44.8 }, { id: 'b', label: 'B', lat: 41.7, lng: 44.81 }]} className="h-80" /><RangeSlider aria-label="Zoom" min={8} max={14} step={0.05} value={v.zoom} onChange={(zoom: any) => { w.want = zoom; setV((o) => ({ ...o, zoom: +zoom })) }} className="w-96" /></main> }
export const Pdf = () => { const [hit, setHit] = useState<any>({ src: 'lease', page: 2 }); w.go = setHit; w.hit = hit; return <main className="p-4"><GlassPdfViewer src={hit.src} load={load} aria-label="Paper" page={hit.page} onPageChange={(page) => { say(hit.src, page); setHit((h: any) => ({ ...h, page })) }} onError={() => say('error')} className="h-[32rem] w-full max-w-2xl" /></main> }
export const Loose = () => { const [hit, setHit] = useState<any>({ src: 'lease', page: 2 }); w.go = setHit; return <main className="p-4"><GlassPdfViewer src={hit.src} load={load} aria-label="Paper" defaultPage={hit.page} onPageChange={(page) => say(hit.src, page)} className="h-[32rem] w-full max-w-2xl" /></main> }
const Best = () => <GlassConfetti active onEnd={() => say('end')}><p>Your best yet</p></GlassConfetti>
export const Pop = () => <main className="flex min-h-[90vh] items-end p-4"><GlassPopover><GlassPopoverTrigger>Go</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>5 km</GlassPopoverTitle><Best /></GlassPopoverContent></GlassPopover></main>
export const Start = () => <main className="p-4"><GlassSheet side="left"><GlassSheetTrigger>Go</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>5 km</GlassSheetTitle><GlassSheetBody><Best /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Tabs = () => { const [t, set] = useState(false); return <main className="p-4"><GlassButton onClick={() => set(true)}>Go</GlassButton><div hidden={!t}><GlassConfetti active={t} onEnd={() => say('end')}><p>Won</p></GlassConfetti></div></main> }
export const Own = () => { const [o, set] = useState(false); return <main className="p-4"><GlassButton onClick={() => set(true)}>Go</GlassButton><div className={`fixed inset-x-0 bottom-0 h-60 bg-white transition-transform duration-500 ${o ? '' : 'translate-y-full'}`}><GlassConfetti active={o} onEnd={() => say('end')}><p>Won</p></GlassConfetti></div></main> }
export const Far = () => <main className="p-4"><GlassButton onClick={() => throwConfetti(document.getElementById('far'))}>Go</GlassButton><div className="h-[2000px]" /><p id="far">Far</p></main>
export const Above = () => <main className="p-4"><p id="up">Up</p><div className="h-[1500px]" /><GlassButton onClick={() => throwConfetti(document.getElementById('up'))}>Go</GlassButton></main>
const who = (n: number) => ['Ana', 'Beka', 'Cecilia Montgomery-Smythe', 'Dato', 'Eka'].slice(0, n).map((name, i) => ({ id: name, name, score: 90 - i * 10 }))
export const Podium = () => <main className="grid gap-4 p-4 md:grid-cols-2">{[1, 2, 3, 5].map((n) => <GlassLeaderboard key={n} aria-label={`T${n}`} podium items={who(n) as any} />)}</main>
export const Pay = () => { const [v, set] = useState<any>(null); return <main className="p-4"><GlassCardInput onValueChange={set} className="w-96" /><output>{JSON.stringify(v)}</output></main> }
