// Steps 2 to 4 for Barcode Scanner, Scatter Plot, Virtual Keyboard.
import { useEffect, useState } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
const w = window as any
const log = (k: string, v?: unknown) => (w.log ??= []).push(v === undefined ? k : `${k} ${JSON.stringify(v)}`)
const reader = { detect: async () => (w.code ? [{ rawValue: w.code, format: 'ean_13', boundingBox: new DOMRect(120, 90, 80, 60) }] : []) } as any
const useStream = () => { const [s, set] = useState<MediaStream>(); useEffect(() => { const c = document.createElement('canvas'); c.width = 320; c.height = 240; const g = c.getContext('2d')!; const id = setInterval(() => { g.fillStyle = `hsl(${Date.now() / 20},60%,60%)`; g.fillRect(0, 0, 320, 240) }, 50); set(c.captureStream(20)); return () => clearInterval(id) }, []); return s }
export const Scan = () => {
  const stream = useStream(); const [on, show] = useState(true); const [active, put] = useState(false); w.show = show; w.put = put; w.active = active
  return <div className="flex gap-6">{on && <GlassBarcodeScanner stream={stream} detector={reader} onScan={(c) => log('one', [c.value, c.typed])} onActiveChange={(a) => log('on', a)} className="w-72" />}{on && <GlassBarcodeScanner stream={stream} detector={reader} active={active} onActiveChange={(a) => { log('two on', a); put(a) }} continuous onScan={(c) => log('two', c.value)} className="w-72" />}</div>
}
type R = { k: string; a: number; b: number; g: string }
const rows = (n: number, base = 0): R[] => Array.from({ length: n }, (_, i) => ({ k: `Shop ${i}`, a: base + ((i * 37) % 50), b: (i * 23) % 40, g: ['North', 'South', 'West'][i % 3] }))
export const Plot = () => {
  const [d, set] = useState(() => rows(12)); const [on, show] = useState(true); w.set = set; w.rows = rows; w.show = show
  return <div className="grid w-[34rem] gap-4">{on && <GlassScatterPlot data={d} x="a" y="b" label="k" group="g" xLabel="Size" yLabel="Price" aria-label="One" onActiveChange={(i) => log('a', i)} />}<GlassScatterPlot data={rows(5)} x="a" y="b" label="k" aria-label="Two" /></div>
}
export const Keys = () => {
  const [a, set] = useState(''); const [on, show] = useState(true); const [sheet, open] = useState(false); const [board, put] = useState(true); w.show = show; w.sheet = open; w.board = put; w.a = a
  return <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }} className="grid gap-4">{on && <GlassInput name="a" aria-label="A" value={a} onValueChange={(v: string) => { log('a', v); set(v) }} />}<GlassInput name="b" aria-label="B" /><button>Send</button>{board && <GlassVirtualKeyboard className="w-[36rem]" />}<GlassSheet open={sheet} onOpenChange={open}><GlassSheetContent><GlassSheetTitle>In a sheet</GlassSheetTitle><GlassInput aria-label="C" /><GlassVirtualKeyboard labels={{ keyboard: 'Second' }} className="w-full" /></GlassSheetContent></GlassSheet></form>
}
