import { useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent } from '@/components/liquid-glass/glass-sheet'
const w = () => window as any
const Text = ({ n }: { n: number }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="h-40"><a href="#x">Part {i}</a></p>)}</>
const use = () => { const [n, setN] = useState(30), [there, put] = useState(true), [cls, set] = useState(''); if (typeof window !== 'undefined') Object.assign(w(), { setN, put, set }); return { n, there, cls } }
export const Page = () => { const { n, there, cls } = use(); return <div className={cls}>{there && <><GlassScrollProgress id="line" /><GlassBackToTop showProgress onClick={() => (w().log ??= []).push('up')} /></>}<article><Text n={n} /></article>
  <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent aria-label="s"><div className="relative"><div id="in" className="h-80 overflow-y-auto"><Text n={20} /></div><GlassScrollProgress id="line2" className="absolute" /><GlassBackToTop label="Up here" className="absolute" /></div></GlassSheetContent></GlassSheet></div> }
export const Boxes = () => { const { n, there, cls } = use(); return <div className={`flex gap-8 p-8 text-right text-3xl tracking-widest uppercase italic ${cls}`}>{['a', 'b'].map((k) => <div key={k} className="relative w-80 overflow-hidden rounded-2xl"><div id={k} className="h-96 overflow-y-auto"><Text n={k === 'a' ? n : 20} /></div>{there && <><GlassScrollProgress id={'line' + k} className="absolute" /><GlassBackToTop label={'up ' + k} extended showProgress className="absolute" /></>}</div>)}</div> }
