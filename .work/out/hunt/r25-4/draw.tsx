import { useRef, useState } from 'react'
import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { Spots, InDialog, InSheet, Corner } from './kit'
const F = ({ cls }: { cls: string }) => <GlassDrawingCanvas aria-label="d" className={cls} labels={{ hint: document.documentElement.lang === 'de' ? 'Zeichnen Sie hier mit dem Finger oder der Maus' : 'დახატეთ აქ თითით ან მაუსით', pen: 'Füllfederhalter', marker: 'Leuchtmarkierstift', eraser: 'Radiergummi', undo: 'Rückgängig machen' }} />
const mk = (cls: string, id: string) => <F key={id} cls={cls} />
export const Sp = () => <Spots make={mk} />
export const Dl = () => <InDialog make={mk} />
export const Sh = () => <InSheet make={mk} />
export const Co = () => <Corner make={(c, i) => <div className="w-72">{mk('w-full', i)}</div>} />
// Pages of a sketch book, each saved to a server that answers late with its own copy; turn a page, come back, undo.
export const Prog = () => {
  const store = useRef<Record<number, string>>({})
  const [page, setPage] = useState(0)
  const [v, setV] = useState<GlassDrawing | null>(null)
  const [saves, setSaves] = useState(0)
  const change = (d: GlassDrawing | null) => { setV(d); const at = page; setTimeout(() => { store.current[at] = JSON.stringify(d); setSaves((n) => n + 1) }, 150) }
  const go = (n: number) => { setPage(n); setV(store.current[n] ? JSON.parse(store.current[n]) : null) }
  return <main className="p-4"><button onClick={() => go(page - 1)} disabled={!page}>Before</button> <button onClick={() => go(page + 1)}>Next</button> <span>page {page}</span> <output>{v?.strokes.length ?? 0}</output> <i>{saves}</i><b>{v ? drawingToPng(v).length > 200 ? 'png' : 'none' : 'empty'}</b><GlassDrawingCanvas aria-label="Sheet" className="h-80 max-w-lg" value={v} onValueChange={change} /></main>
}
