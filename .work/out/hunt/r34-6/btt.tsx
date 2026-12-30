// classes: bottom-24 absolute z-50 bg-rose-600
import { useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
export { default as Basic } from '@/docs/demos/glass-back-to-top-basic'
export { default as Progress } from '@/docs/demos/glass-back-to-top-progress'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const Long = ({ n = 120 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-1">Line {i} of a long log.</p>)}</>
export const Page = () => { const [n, set] = useState(120); w().setN = set; return <><a href="#x" id="first">First</a><main><Long n={n} /></main><GlassBackToTop id="b" /></> }
export const Fab = () => <><main><Long /></main><GlassFloatingActionButton aria-label="Write" icon={<svg />} /><GlassBackToTop className="bottom-24 z-50" style={{ marginInlineEnd: 4 }} size="md" after={100} label="Nach oben" /></>
export const All = () => { const [s, set] = useState(0); w().log = []; return <><main><Long /></main>{(['bottom-start', 'bottom-center', 'bottom-end'] as const).map((p, i) => <GlassBackToTop key={p} position={p} extended={i !== 2} showProgress={i !== 0} label={`To top ${i}`} icon={i === 2 ? <svg id="mine" viewBox="0 0 9 9"><circle cx="4" cy="4" r="4" /></svg> : undefined} material={i === 1 ? 'tinted' : undefined} buttonClassName={i === 1 ? 'bg-rose-600' : ''} onClick={(e) => { w().log.push(i); set(s + 1); if (i === 2) e.preventDefault() }} />)}</> }
export const Box = () => <><a href="#p">page</a><div className="relative w-96"><div id="s" className="h-80 overflow-y-auto"><a href="#x" id="first">First</a><Long /></div><GlassBackToTop className="absolute" /></div><Long n={60} /></>
export const Area = () => <div className="relative w-96"><GlassScrollArea className="h-80"><a href="#x" id="first">First</a><Long /></GlassScrollArea><GlassBackToTop className="absolute" /></div>
export const Dlg = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle><div className="relative"><div className="h-72 overflow-y-auto"><Long /></div><GlassBackToTop className="absolute" /></div></GlassDialogContent></GlassDialog>
export const Shell = () => <div className="-m-4 flex h-dvh flex-col overflow-hidden"><header className="h-14">Bar</header><div className="flex min-h-0 flex-1"><nav className="w-40 overflow-y-auto"><Long /></nav><main id="s" className="flex-1 overflow-y-auto"><a href="#x" id="first">First</a><Long /></main></div><GlassBackToTop /></div>
