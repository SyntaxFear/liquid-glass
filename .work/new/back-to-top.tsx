import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassBackToTop, type GlassBackToTopProps } from '@/components/liquid-glass/glass-back-to-top'
import { NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const Lines = ({ n = 60 }: { n?: number }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="h-10"><a href={`#${i}`}>Line {i}</a></p>)}</>
/** A box of its own, some way down already. */
const Box = ({ at = 200, children, ...rest }: { at?: number; children?: ReactNode } & GlassBackToTopProps) => {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => void box.current?.scrollTo({ top: at, behavior: 'instant' }), [at])
  return <div className="relative w-full max-w-72 overflow-clip rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]"><div ref={box} data-box="" tabIndex={0} role="region" aria-label="Lines" className={`h-64 overflow-y-auto p-4 ${NO_BARS}`}>{children ?? <Lines />}</div><GlassBackToTop after={100} className="absolute" {...rest} /></div>
}
export const Basic = () => <Box />
export const Many = () => <Box showProgress extended />
export const Empty = () => <Box extended label="ზემოთ" />
export const Long = () => <Box extended showProgress position="bottom-center" size="md" label="Zurück zum Anfang" />
/** On the page itself. */
const Page = (props: GlassBackToTopProps & { n?: number }) => { const { n, ...rest } = props; return <div className="w-full"><Lines n={n} /><GlassBackToTop {...rest} /></div> }
export const OnPage = () => <Page showProgress onClick={() => say('click')} />
export const Short = () => <Page n={2} after={0} />
export const Stops = () => <Page onClick={(e) => e.preventDefault()} />
/** A page with a list on it that scrolls by itself, right under the button; and a sidebar. */
export const Both = () => <div className="w-full"><div data-side="" className="fixed start-0 top-0 h-40 w-40 overflow-y-auto"><Lines /></div><Lines n={12} /><div data-inner="" className="h-[600px] w-full overflow-y-auto"><Lines n={90} /></div><Lines /><GlassBackToTop /></div>
/** An app whose page is a box that fills the window. */
export const App = () => <div data-app="" className="fixed inset-0 overflow-y-auto"><Lines /><GlassBackToTop /></div>
export const Grows = () => { const [n, set] = useState(60); w().lines = set; return <Page n={n} /> }
export const Leaves = () => { const [there, set] = useState(true); w().leave = () => set(false); return <div className="w-full"><Lines />{there && <GlassBackToTop />}</div> }
export const Again = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, []); return <div data-draws={n}><Box icon={<svg viewBox="0 0 24 24" data-n={{ n } as never} stroke="currentColor"><path d="M12 19V5" /></svg>}><Lines n={60} /></Box></div> }
export const Places = () => <Page position="bottom-start" buttonClassName="bg-black text-white" material="tinted" className="bottom-24" id="own" data-x="1" />
