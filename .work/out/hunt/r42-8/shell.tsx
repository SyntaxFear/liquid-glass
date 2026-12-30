import { GlassCard } from '@/components/liquid-glass/glass-card'
const Rows = () => <div className="p-4">{['#e8b020', '#7a4fc0', '#e8b020', '#7a4fc0', '#e8b020', '#7a4fc0', '#e8b020', '#7a4fc0'].map((c, i) => <article key={i} className="mb-3 h-24 rounded-2xl" style={{ background: c }}>Letter {i}</article>)}</div>
const Bar = () => <div className="absolute bottom-6 left-6"><GlassCard className="g w-40 p-4">Bar</GlassCard></div>
const App = ({ c }: { c: string }) => <div className={`${c} flex flex-col`}><div className="relative min-h-0 flex-1"><div className="h-full overflow-auto"><Rows /></div><Bar /></div></div>
export const Fixed = () => <App c="fixed inset-0" />
export const Absolute = () => <App c="absolute inset-0" />
export const Screen = () => <App c="h-screen" />
export const FixedOnPage = () => <><div className="h-[700px]" /><App c="fixed inset-0" /></>
export const FixedPlain = () => <div className="fixed inset-0"><Rows /><Bar /></div>
export const FixedBg = () => <App c="fixed inset-0 bg-white" />
export const PinnedOnPage = () => <><Rows /><div className="fixed bottom-6 left-6"><GlassCard className="g w-40 p-4">Bar</GlassCard></div></>
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const sea = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="#e8b020" d="M0 0h900v600H0z"/><path fill="#7a4fc0" d="M0 0h900v300H0z"/></svg>')}`
// a short page over a wallpaper that stays, a bar at the foot
export const Wallpaper = () => <div><img src={sea} alt="" className="fixed inset-0 -z-10 size-full object-cover" /><h1 className="text-3xl">Good morning</h1><p>Two meetings today.</p><div className="fixed bottom-6 left-6"><GlassCard className="g w-40 p-4">Bar</GlassCard></div></div>
export const WallpaperColour = () => <div><div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#7a4fc0] to-[#e8b020]" /><h1 className="text-3xl">Good morning</h1><p>Two meetings today.</p><div className="fixed bottom-6 left-6"><GlassCard className="g w-40 p-4">Bar</GlassCard></div></div>
// a header in the page, the rest of the window by its sides
export const Under = () => <div><header className="h-14 bg-white p-4">Mail</header><main className="absolute inset-x-0 top-14 bottom-0 overflow-auto"><Rows /></main><div className="fixed bottom-6 left-6"><GlassCard className="g w-40 p-4">Bar</GlassCard></div></div>
