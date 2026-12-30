import { useEffect, useRef, useState } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
const c = 'max-w-md'
export const Widths = () => <div data-all="">{[
  ['product', <GlassProductCard title="Mug" price={4} currency="EUR" className={c} />], ['funnel', <GlassFunnelChart aria-label="f" className={c} data={[{ label: 'Opened the page', value: 9 }, { label: 'Paid', value: 3 }]} />],
  ['scatter', <GlassScatterPlot aria-label="s" className={c} data={[{ a: 1, b: 2 }, { a: 3, b: 4 }]} x="a" y="b" />], ['draw', <GlassDrawingCanvas aria-label="d" className={c} />], ['stack', <GlassCardStack aria-label="t" className={c}><p>One</p><p>Two</p></GlassCardStack>],
  ['eq', <GlassEqualizer aria-label="e" className={c} />], ['org', <GlassOrgChart aria-label="o" className={c} items={[{ value: 'a', label: 'Ana', children: [{ value: 'b', label: 'Bo' }, { value: 'c', label: 'Cy' }] }]} />], ['flow', <GlassFlowDiagram aria-label="w" className={c} data={[{ from: 'Ask', to: 'Answer' }]} />], ['tilt', <GlassTiltCard className={c}>Words</GlassTiltCard>], ['joy', <GlassJoystick aria-label="j" className={c} />], ['scan', <GlassBarcodeScanner className={c} />]].map(([n, e]: any) => <div key={n} data-n={n} className="mb-4">{e}</div>)}</div>
export const Found = () => {
  const [stream, set] = useState<MediaStream>(), [got, setGot] = useState<string[]>([]), [much, setMuch] = useState(false), on = useRef('')
  ;(window as any).hold = (v: string) => (on.current = v)
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!; let n = 0; const draw = () => { x.fillStyle = `hsl(${(n += 1) % 40} 40% 40%)`; x.fillRect(0, 0, 960, 720); x.fillStyle = '#fff'; x.fillRect(360, 240, 240, 240) }; draw(); set(c.captureStream()); const t = setInterval(draw, 60); return () => clearInterval(t) }, [])
  return <div>{much && <p className="mb-4 bg-white p-4 text-black">A notice</p>}<GlassBarcodeScanner continuous className="max-w-md" stream={stream} detector={{ detect: async () => (on.current ? [{ rawValue: on.current, format: 'qr_code', boundingBox: { x: 360, y: 240, width: 240, height: 240 } }] : []) }} onScan={({ value }) => setGot((g) => [...g, value])} /><p data-got>{got.join()}</p><GlassButton size="sm" onClick={() => setMuch(!much)}>Notice</GlassButton></div>
}
