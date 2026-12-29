import { useState } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const paper = (pages: number): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number) => ({
    getViewport: ({ scale }) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }),
    render: ({ canvas, viewport }: { canvas: HTMLCanvasElement; viewport: { width: number } }) => {
      const g = canvas.getContext('2d')!
      g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height); g.scale(viewport.width / 420, viewport.width / 420); g.fillStyle = '#1c1d20'; g.font = '20px sans-serif'; g.fillText(`Sheet ${number}`, 40, 60)
      return { promise: wait(10), cancel: () => {} }
    },
    getTextContent: async () => ({ items: [`Sheet ${number}`, 'The harbour'].map((str, i) => ({ str, transform: [20, 0, 0, 20, 40, 535 - i * 30], width: str.length * 11, fontName: 'a', hasEOL: true, dir: 'ltr' })), styles: { a: { ascent: 0.9 } } }),
    getAnnotations: async () => [],
  }),
  getPageIndex: async (ref: any) => ref.num - 1,
  loadingTask: { destroy: () => {} },
}) as unknown as GlassPdfDocument
const locked = async ({ password }: { password?: string }) => { await new Promise((r) => setTimeout(r, 40)); if (password !== 'sesame') throw Object.assign(new Error('no'), { name: 'PasswordException' }); return paper(9) }
const Long = ({ n = 30 }: { n?: number }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-2">Line {i}</p>)}</>

/** Its page is in the address; two files, a menu beside it. */
export const Files = () => { const [src, go] = useState('a'), [page, turn] = useState(() => Number(new URLSearchParams(location.search).get('page') ?? 1)); return <div className="p-4"><button type="button" onClick={() => { go(src === 'a' ? 'b' : 'a'); turn(1) }}>Other file</button><GlassPdfViewer src={src} load={async ({ src }) => (await new Promise((r) => setTimeout(r, 40)), paper(src === 'a' ? 9 : 4))} page={page} onPageChange={(p) => { turn(p); const u = new URL(location.href); u.searchParams.set('page', String(p)); history.replaceState(null, '', u) }} aria-label="File" className="h-[500px]" /><output>{src + page}</output></div> }
/** In a dialog, found in and shut. */
export const InDialog = () => <div className="p-4"><GlassDialog><GlassDialogTrigger>Read</GlassDialogTrigger><GlassDialogContent className="w-[640px] max-w-full"><GlassDialogTitle>Guide</GlassDialogTitle><GlassPdfViewer src="a" load={async () => paper(9)} aria-label="File" className="h-[420px]" /></GlassDialogContent></GlassDialog></div>
/** One with a password beside the fields of a form. */
export const Locked = () => { const [sent, set] = useState(0); return <GlassForm className="p-4" onSubmit={() => { set((n) => n + 1) }}><GlassInput name="name" aria-label="Name" /><GlassPdfViewer src="a" load={locked} aria-label="Contract" className="h-96" /><GlassButton type="submit">Sign</GlassButton><output>{sent}</output></GlassForm> }

/** The line in a sheet, over a tab's text, and with an accordion that makes the text longer. */
export const Line = () => { const [tab, set] = useState('a'); return <div className="p-4"><GlassSheet><GlassSheetTrigger>Terms</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody><div className="relative"><div data-box="sheet" className="h-60 overflow-y-auto"><Long /></div><GlassScrollProgress data-line="sheet" className="absolute" /></div></GlassSheetBody></GlassSheetContent></GlassSheet>
  <GlassTabs aria-label="Text" value={tab} onValueChange={set} options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><div className="relative mt-3">{tab === 'a' && <div data-box="a" className="h-48 overflow-y-auto"><Long /></div>}{tab === 'b' && <div data-box="b" className="h-48 overflow-y-auto"><Long n={60} /></div>}<GlassScrollProgress data-line="tab" className="absolute" /></div>
  <div className="relative mt-6"><div data-box="acc" className="h-48 overflow-y-auto"><GlassAccordion type="single" collapsible><GlassAccordionItem value="1"><GlassAccordionTrigger>More</GlassAccordionTrigger><GlassAccordionContent><Long /></GlassAccordionContent></GlassAccordionItem></GlassAccordion><Long n={8} /></div><GlassScrollProgress data-line="acc" className="absolute" /></div></div> }
/** A board in a tab that is hidden at first and stays mounted. */
export const Hidden = () => { const [on, set] = useState(false); return <div className="p-4"><button type="button" onClick={() => set(!on)}>Show</button><div style={{ display: on ? undefined : 'none' }}><GlassMasonryGrid>{Array.from({ length: 9 }, (_, i) => <div key={i} style={{ height: 50 + ((i * 37) % 90) }}>Card {i}</div>)}</GlassMasonryGrid></div></div> }
/** Each row goes once held. */
export const Rows = () => { const [rows, set] = useState(['one', 'two', 'three']); return <ul className="p-4">{rows.map((r) => <li key={r} className="py-2">{r} <GlassHoldButton duration={300} aria-label={`Hold to delete ${r}`} onConfirm={() => set((all) => all.filter((x) => x !== r))}>Hold to delete</GlassHoldButton></li>)}<li><button type="button">End</button></li></ul> }
