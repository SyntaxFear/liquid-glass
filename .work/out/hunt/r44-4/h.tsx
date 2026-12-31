import { startTransition, useDeferredValue, useState } from 'react'
import { GlassPdfViewer, type GlassPdfDocument, type GlassPdfZoom } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
const W = () => (typeof window === 'undefined' ? {} : window) as any
const say = (key: string, value: unknown) => typeof window !== 'undefined' && ((W().facts ??= {})[key] = value)
const count = (key: string) => say(key, Number(W().facts?.[key] || 0) + 1)
const log = (k: string, v: unknown) => void (W()[k] = [...(W()[k] ?? []), v])
function useLate<T>(first: T, how: string): [T, (v: T) => void] {
  const [v, set] = useState(first), d = useDeferredValue(v)
  return [how === 'deferred' ? d : v, (n) => how === 'raf' ? void requestAnimationFrame(() => set(n)) : how === 'transition' ? startTransition(() => set(n)) : how === 'late' ? void setTimeout(() => set(n), 150) : set(n)]
}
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
const made = (doc: () => GlassPdfDocument, after = 20) => async () => (count('loads'), await new Promise((done) => setTimeout(done, after)), doc())


const mixed = (n: number) => (n % 3 ? [420, 595] : [595, 420])
const load = async ({ src }: { src: string }) => { const wait = src === 'slow.pdf' ? 1500 : 500; await new Promise((r) => setTimeout(r, wait)); return paper(src === 'b.pdf' ? 7 : 20, { size: mixed, wait: 60, text: (n) => [src + ' sheet ' + n, 'The harbour and the café'] }) }
const Pdf = ({ how }: { how: string }) => { const [src, setSrc] = useState('a.pdf'); const [page, setPage] = useLate(1, how); const [zoom, setZoom] = useLate<GlassPdfZoom>('width', how); Object.assign(W(), { page, zoom, setSrc, go: setPage })
  return <GlassPdfViewer src={src} load={load} aria-label="Guide" className="h-[36rem]" {...(how === 'own' ? { onPageChange: (n: number) => (W().page = n) && log('pages', n), onZoomChange: (z: GlassPdfZoom) => (W().zoom = z) } : { page, onPageChange: (n: number) => { log('pages', n); setPage(n) }, zoom, onZoomChange: (z: GlassPdfZoom) => { log('zooms', z); setZoom(z) } })} /> }
export const PdfOwn = () => <Pdf how="own" />
export const PdfNow = () => <Pdf how="" />
export const PdfTransition = () => <Pdf how="transition" />
export const PdfDeferred = () => <Pdf how="deferred" />
export const PdfLate = () => <Pdf how="late" />
const Share = ({ how }: { how: string }) => { const [open, set] = useLate(false, how); W().open = open
  const wait = (n: string, ms: number, bad = false) => () => { log('sel', n); return new Promise<void>((r, no) => setTimeout(() => (bad ? no(new Error('no')) : r()), ms)) }
  return <GlassShareSheet {...(how === 'own' ? {} : { open })} onOpenChange={(o) => { log('oc', o); set(o) }}><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Harbour walk" url="/walks/harbour"><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana Beridze" shape="circle" onSelect={wait('ana', 900)} /><GlassShareSheetTarget label="Kwame Mensah" shape="circle" onSelect={wait('kwame', 600, true)} /><GlassShareSheetTarget label="Lucia" shape="circle" onSelect={() => log('sel', 'lucia')} /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log('copied', t)} /><GlassShareSheetAction label="Print" onSelect={() => log('sel', 'print')} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet> }
export const ShareOwn = () => <Share how="own" />
export const ShareTransition = () => <Share how="transition" />
export const ShareDeferred = () => <Share how="deferred" />
export const ShareLate = () => <Share how="late" />
void GlassButton
