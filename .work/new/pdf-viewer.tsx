import { useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPdfViewer, type GlassPdfDocument, type GlassPdfRequest, type GlassPdfZoom } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassToolbarButton, GlassToolbarGroup } from '@/components/liquid-glass/glass-toolbar'

declare global {
  interface Window {
    facts: Record<string, any>
  }
}
const say = (key: string, value: unknown) => typeof window !== 'undefined' && ((window.facts ??= {})[key] = value)
const count = (key: string) => say(key, Number((typeof window !== 'undefined' && window.facts?.[key]) || 0) + 1)

async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
export const Basic = () => <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The guide" />
export const None = () => <GlassPdfViewer src={null} load={openPdf} />
export const Wrong = () => <GlassPdfViewer src="/no-such.pdf" load={openPdf} onError={() => count('errors')} />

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

export const Many = () => <GlassPdfViewer src="a" load={made(() => paper(1000))} onPageChange={(page) => (say('page', page), count('pages'))} aria-label="A thousand" />
export const Long = () => <GlassPdfViewer src="a" load={made(() => paper(3, { text: () => ['Donaudampfschifffahrtsgesellschaftskapitän', 'مرحبا بالعالم', 'Crème brûlée'] }))} aria-label="Long words" />
export const Mixed = () => <GlassPdfViewer src="a" defaultPage={9} load={made(() => paper(12, { size: (n) => (n % 3 ? [420, 595] : [595, 420]) }))} onPageChange={(page) => say('page', page)} aria-label="Mixed" />
export const Wide = () => <GlassPdfViewer src="a" load={made(() => paper(12, { size: (n) => (n === 3 ? [3000, 595] : n === 6 ? [595, 420] : [420, 595]) }))} onPageChange={(page) => say('page', page)} aria-label="One far wider" className="h-[30rem] w-[528px]" />
const uneven = () => paper(12, { size: (n) => (n === 3 ? [900, 595] : n % 3 ? [420, 595] : [595, 420]) })
export const Resized = () => <GlassPdfViewer src="a" load={made(uneven)} aria-label="Resized" />
export const ResizedHeld = () => <GlassPdfViewer src="a" defaultZoom={0.5} load={made(uneven)} aria-label="Resized, at a zoom of its own" />
const four = [[595, 842], [842, 595], [220, 700], [2000, 800], [595, 842], [595, 842]]
export const Four = () => <GlassPdfViewer src="a" load={made(() => paper(6, { size: (n) => four[n - 1] }))} onPageChange={(page) => say('page', page)} aria-label="Four sizes" />
export const One = () => <GlassPdfViewer src="a" load={made(() => paper(1))} aria-label="One" className="h-72 w-80 rounded-2xl" />
export const Slow = () => <GlassPdfViewer src="a" load={made(() => paper(30, { wait: 200 }))} onPageChange={(page) => (say('page', page), count('pages'))} aria-label="Slow" className="w-96" />
export const Never = () => <GlassPdfViewer src="a" load={() => new Promise(() => {})} aria-label="Never" />

export function Password() {
  return (
    <GlassPdfViewer
      src="a"
      aria-label="Locked"
      load={async ({ password }) => {
        count('loads')
        await new Promise((done) => setTimeout(done, 80))
        if (password !== 'sesame') throw Object.assign(new Error('locked'), { name: 'PasswordException' })
        return paper(2)
      }}
    />
  )
}
export function Mending() {
  return (
    <GlassPdfViewer
      src="a"
      aria-label="Mending"
      load={async () => {
        count('loads')
        if (window.facts.loads < 3) throw new Error('no')
        return paper(2)
      }}
    />
  )
}
export function Held({ take = true }: { take?: boolean }) {
  const [page, setPage] = useState(3)
  const [zoom, setZoom] = useState<GlassPdfZoom>(1)
  say('state', { page, zoom })
  return (
    <div className="w-[600px]">
      <GlassPdfViewer src="a" load={made(() => paper(20))} page={page} onPageChange={(next) => (say('told', next), setPage(next))} zoom={zoom} onZoomChange={(next) => (say('zoom', next), take && setZoom(next))} aria-label="Held" />
      <button type="button" onClick={() => setPage(15)}>
        Fifteen
      </button>
      <button type="button" onClick={() => setZoom(2)}>
        Twice
      </button>
    </div>
  )
}
/** In a tab that is hidden and shown again. */
export function Tabbed({ hidden = false }: { hidden?: boolean }) {
  const [page, setPage] = useState(3)
  const [away, setAway] = useState(hidden)
  return (
    <div className="w-[600px]">
      <button type="button" onClick={() => setAway(!away)}>
        Tab
      </button>
      <button type="button" onClick={() => setPage(5)}>
        Five
      </button>
      <div hidden={away}>
        <GlassPdfViewer src="a" load={made(() => paper(6))} page={page} onPageChange={(next) => (say('told', next), next !== page && count('tells'), setPage(next))} aria-label="In a tab" />
      </div>
    </div>
  )
}
export const TabbedAway = () => <Tabbed hidden />
/** A page and a zoom in one go: `window.both(page, zoom)`. */
export function Both() {
  const [page, setPage] = useState(2)
  const [zoom, setZoom] = useState<GlassPdfZoom>('width')
  say('page', page)
  if (typeof window !== 'undefined') (window as any).both = (page: number, zoom: GlassPdfZoom) => ((window.facts.told = []), setZoom(zoom), setPage(page))
  return <GlassPdfViewer src="a" load={made(() => paper(12))} page={page} onPageChange={(next) => ((window.facts.told ??= []).push(next), setPage(next))} zoom={zoom} onZoomChange={setZoom} aria-label="Both" className="h-[30rem] w-[528px]" />
}
/** The next file, with its page and its zoom, in one go: `window.next(page, zoom)`. */
export function NextFile() {
  const [file, setFile] = useState({ src: 1, page: 1, zoom: 1.5 as GlassPdfZoom })
  say('page', file.page)
  if (typeof window !== 'undefined') (window as any).next = (page: number, zoom: GlassPdfZoom) => setFile({ src: file.src + 1, page, zoom })
  return <GlassPdfViewer src={file.src} load={made(() => paper(12), 100)} page={file.page} onPageChange={(page) => setFile((old) => ({ ...old, page }))} zoom={file.zoom} onZoomChange={(zoom) => setFile((old) => ({ ...old, zoom }))} aria-label="Files" className="h-[30rem] w-[528px]" />
}
export const Refusing = () => <Held take={false} />
export function Other() {
  const [file, setFile] = useState('a')
  return (
    <div>
      <GlassPdfViewer src={file} load={({ src }) => (count('loads'), Promise.resolve(paper(src === 'a' ? 5 : 2)))} aria-label="Files" />
      <button type="button" onClick={() => setFile('b')}>
        Other
      </button>
    </div>
  )
}
export const Actions = () => (
  <GlassPdfViewer
    src="a"
    load={made(() => paper(4))}
    aria-label="With more"
    actions={
      <GlassToolbarGroup label="File">
        <GlassToolbarButton label="Download" onSelect={() => count('downloads')} />
      </GlassToolbarGroup>
    }
  />
)
export const InDialog = () => (
  <GlassDialog>
    <GlassDialogTrigger>Open</GlassDialogTrigger>
    <GlassDialogContent>
      <GlassPdfViewer src="a" load={made(() => paper(4))} aria-label="In a dialog" className="h-80" />
    </GlassDialogContent>
  </GlassDialog>
)
export const InForm = () => (
  <form onSubmit={(event) => (event.preventDefault(), count('sent'))}>
    <GlassPdfViewer src="a" load={made(() => paper(9))} aria-label="In a form" className="w-[600px]" />
    <button type="submit">Send</button>
  </form>
)
export const Small = () => <GlassPdfViewer src="a" defaultZoom={0.25} load={made(() => paper(40))} onPageChange={(page) => say('page', page)} aria-label="Small" />
/** A list of files; the page is the viewer's own. */
export const Files = () => {
  const [file, set] = useState('a')
  return (
    <>
      <GlassPdfViewer src={file} load={made(() => paper(file === 'a' ? 9 : 2))} aria-label="Files" />
      <button type="button" onClick={() => set('b')}>file b</button>
    </>
  )
}
