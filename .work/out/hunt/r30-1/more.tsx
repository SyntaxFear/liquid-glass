import { useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const put = (...v: any[]) => void w.log.push(v)

export const Board = () => {
  const [all, set] = useState([1, 2, 3, 4, 5]), [ask, setAsk] = useState<number | null>(null)
  return (
    <div className="w-[700px] p-6">
      <GlassMasonryGrid>
        {all.map((n) => (
          <GlassPanel key={n} className="p-3" style={{ minHeight: 60 + n * 24 }}>
            <p>Card {n}</p>
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger>Menu {n}</GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent>
                <GlassDropdownMenuItem onClick={() => set((l) => [...l, Math.max(...l) + 1])}>Copy</GlassDropdownMenuItem>
                <GlassDropdownMenuItem onClick={() => setAsk(n)}>Rename</GlassDropdownMenuItem>
                <GlassDropdownMenuItem onClick={() => flushSync(() => set((l) => l.filter((x) => x !== n)))}>Delete</GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
            <GlassLikeButton count={n} />
          </GlassPanel>
        ))}
      </GlassMasonryGrid>
      <GlassDialog open={ask !== null} onOpenChange={(o) => !o && setAsk(null)}>
        <GlassDialogContent><GlassDialogTitle>Rename</GlassDialogTitle><GlassInput aria-label="Name" /></GlassDialogContent>
      </GlassDialog>
    </div>
  )
}

const Sketch = () => {
  const [v, set] = useState<any>(null)
  return <GlassDrawingCanvas aria-label="Sketch" value={v} onValueChange={(d) => { put('drawn', d?.strokes.length ?? 0); flushSync(() => set(d)) }} className="h-64" />
}
export const DrawPop = () => (
  <div className="p-6"><GlassPopover><GlassPopoverTrigger render={<GlassButton>Open</GlassButton>} /><GlassPopoverContent className="w-96"><GlassPopoverTitle>Sketch</GlassPopoverTitle><Sketch /></GlassPopoverContent></GlassPopover></div>
)
export const DrawBox = () => (
  <div className="p-6"><GlassDialog><GlassDialogTrigger render={<GlassButton>Open</GlassButton>} /><GlassDialogContent><GlassDialogTitle>Sketch</GlassDialogTitle><Sketch /></GlassDialogContent></GlassDialog></div>
)

const days = Array.from({ length: 12 }, (_, i) => ({ day: new Date(2026, 8, 7 + i), open: 200 + i, high: 206 + i, low: 196 + i, close: 203 + i }))
const Coffee = () => {
  const [at, set] = useState<any>(null)
  return <><GlassCandlestickChart aria-label="Coffee" height={200} data={days} x="day" onActiveChange={(...a: any[]) => { put('read', a[0] === null ? 'none' : typeof a[0]); flushSync(() => set(a[0])) }} /><p>{at === null ? 'none' : 'some'}</p></>
}
export const Candles = () => (
  <div className="p-6"><GlassPopover><GlassPopoverTrigger render={<GlassButton>Open</GlassButton>} /><GlassPopoverContent className="w-96"><GlassPopoverTitle>Coffee</GlassPopoverTitle><Coffee /></GlassPopoverContent></GlassPopover></div>
)
