import { useEffect, useState, type ReactNode } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
const w = window as any; w.log = []
function One({ after = 1200, continuous = false, k = '' }: { after?: number; continuous?: boolean; k?: string }) {
  const [stream, set] = useState<MediaStream>(); const [t0, setT] = useState(0)
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!; const d = () => { x.fillStyle = '#8a7461'; x.fillRect(0, 0, 960, 720); x.fillStyle = '#fff'; x.fillRect(330, 200, 300, 300); x.fillStyle = '#000'; x.fillRect(380 + Math.random(), 250, 200, 200) }; d(); set(c.captureStream()); const i = setInterval(d, 40); return () => clearInterval(i) }, [])
  return <GlassBarcodeScanner stream={stream} continuous={continuous} onActiveChange={(v: boolean) => { w.log.push(k + 'active' + v); if (v) setT(performance.now()) }} detector={{ detect: async () => (t0 && performance.now() - t0 > after ? [{ rawValue: 'A1', format: 'qr_code', boundingBox: { x: 380, y: 250, width: 200, height: 200 } }] : []) }} onScan={({ value }) => w.log.push(k + 'scan' + value)} />
}
const T = 'The harbour opens at six and the first boat leaves at seven, with room for forty people. '
const Wrap = ({ children }: { children: ReactNode }) => <main className="p-4">{children}</main>
export const Column = () => <Wrap><div data-s="" className="flex h-80 flex-col gap-4 overflow-y-auto"><p>{T.repeat(4)}</p><One /><p>{T.repeat(5)}</p></div></Wrap>
export const Two = () => <Wrap><div className="grid grid-cols-2 gap-3"><One k="a" /><One k="b" after={99999} /></div></Wrap>
export const Later = () => { const [on, set] = useState(false); return <Wrap><button onClick={() => set(!on)}>show</button><div hidden={!on}><One continuous /></div></Wrap> }
