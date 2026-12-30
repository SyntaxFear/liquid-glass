import { useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
const Rows = ({ n }: { n: number }) => <>{Array.from({ length: n }, (_, i) => <p key={i} style={{ height: 40, background: i % 2 ? '#8ac' : undefined }}>Row {i}</p>)}</>
export const Page = () => { const [n, set] = useState(60); (window as any).rows = set; return <div><GlassScrollProgress /><button id="first">first</button><Rows n={n} /><button id="lastb">last</button><GlassBackToTop showProgress extended label="Up" /></div> }
export const Box = () => { const [n, set] = useState(30); (window as any).rows = set; return <div className="p-4"><div className="relative h-80 overflow-clip rounded-2xl"><GlassScrollProgress className="absolute" /><div id="box" tabIndex={0} className="h-80 overflow-y-auto"><Rows n={n} /></div><GlassBackToTop after={0} className="absolute" position="bottom-center" /></div></div> }
