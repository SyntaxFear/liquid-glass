import { useEffect, useRef, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import Marquee from '@/docs/demos/glass-marquee-basic'
import Confetti from '@/docs/demos/glass-confetti-basic'
import Flip from '@/docs/demos/glass-flip-clock-basic'
import Skeleton from '@/docs/demos/glass-skeleton-basic'
import Spinner from '@/docs/demos/glass-spinner-basic'
import Ticker from '@/docs/demos/glass-number-ticker-basic'
import Badge from '@/docs/demos/glass-badge-basic'
import Watch from '@/docs/demos/glass-stopwatch-basic'
import Player from '@/docs/demos/glass-video-player-basic'
const w = window as any, C = ['#2f6f8f', '#e8b020', '#c8402f', '#205030', '#7a4fc0', '#111111']
const act = (f: () => void) => { w.act = f }
const every = (ms: number, f: (n: number) => void) => { let n = 0; if (!ms) { let r = 0; const go = () => { if (!w.STOP) f(n++); r = requestAnimationFrame(go) }; go(); return () => cancelAnimationFrame(r) } const t = setInterval(() => w.STOP || f(n++), ms); return () => clearInterval(t) }
const useOn = () => { const [t, set] = useState(false); useEffect(() => act(() => set((v) => !v)), []); return t }
const useN = (ms: number) => { const [n, set] = useState(0); useEffect(() => every(ms, (n) => set(n + 1)), []); return n }
const Rows = ({ from = 0, n = 14 }) => <>{Array.from({ length: n }, (_, i) => <article key={i} className="mb-3 h-24 rounded-2xl p-4 text-white" style={{ background: C[(i + from) % 6] }}>Order {i}</article>)}</>
const Pin = () => <div className="fixed inset-x-4 bottom-4 z-10"><GlassCard className="p-6">Pinned</GlassCard></div>
const Bar = () => <GlassNavbar className="fixed inset-x-4 top-4 z-10"><span>Harbour</span></GlassNavbar>
const Page = ({ children }: any) => <div className="p-4 pt-24"><Bar />{children}<Pin /></div>
// --- (1) cost: 2,000 rows
const Buttons = () => <div className="mb-3 flex flex-wrap gap-2">{['All', 'Open', 'Paid', 'Late', 'Draft', 'Sent', 'Mine', 'Team'].map((t) => <GlassButton key={t}>{t}</GlassButton>)}</div>
/** a price board: each tick some rows flash by class and their words change */
const Board = ({ rows = 2000, ms = 100, cls = true, some = 40, buttons = true }: any) => { const n = useN(ms); return <Page>{buttons && <Buttons />}<table className="w-full"><tbody>{Array.from({ length: rows }, (_, i) => { const hot = (i * 7919) % rows >= (n * some) % rows && (i * 7919) % rows < (n * some) % rows + some; return <tr key={i}><td>Row {i}</td><td><span className={cls && hot ? 'text-red-600' : ''}>{((i * 37 + (hot ? n : 0)) % 900) / 10}</span></td></tr> })}</tbody></table></Page> }
export const Board2000 = () => <Board />
export const Board2000All = () => <Board some={2000} ms={250} />
export const Board2000Words = () => <Board cls={false} />
export const Board2000NoButtons = () => <Board buttons={false} />
/** a log: a line on every 50 ms goes on at the end, of 2,000 */
export const Log2000 = () => { const n = useN(50); return <Page><Buttons /><div>{Array.from({ length: 2000 }, (_, i) => <p key={n + i}>Line {n + i}</p>)}</div></Page> }
export const LogBox = () => { const n = useN(50); return <Page><Buttons /><div className="h-80 overflow-auto">{Array.from({ length: 2000 }, (_, i) => <p key={n + i}>Line {n + i}</p>)}</div></Page> }
export const Rest2000 = () => <Page><Buttons /><div>{Array.from({ length: 2000 }, (_, i) => <p key={i}>Line {i}</p>)}</div></Page>
const K = (D: any) => () => <Page><D /><Rows /></Page>
export const KMarquee = K(Marquee), KConfetti = K(Confetti), KFlip = K(Flip), KSkeleton = K(Skeleton), KSpinner = K(Spinner), KTicker = K(Ticker), KBadge = K(Badge), KWatch = K(Watch), KQuiet = K(() => null)
// --- a word that changes while a stopwatch runs
const WordPage = ({ B }: any) => { const t = useOn(); return <Page><B /><div className="mt-2 text-6xl leading-[60px] font-black break-all">{Array.from({ length: 16 }, (_, i) => <p key={i} className="h-[60px] overflow-hidden">{(t ? 'WWWWMMMM' : 'iiii....').repeat(4)}</p>)}</div></Page> }
const Frames = () => { const n = useN(0); return <p>{(n / 60).toFixed(2)} s</p> }
const Tenths = () => { const n = useN(50); return <p>{(n / 20).toFixed(2)} s</p> }
const Secs = () => { const n = useN(1000); return <p>{n} s</p> }
export const WordQuiet = () => <WordPage B={() => null} />
const Stopw = () => <GlassStopwatch aria-label="Run" />
export const WordStopwatch = () => <WordPage B={Stopw} />
export const WordFrames = () => <WordPage B={Frames} />
export const WordTenths = () => <WordPage B={Tenths} />
export const WordSecs = () => <WordPage B={Secs} />
export const WordFlip = () => <WordPage B={Flip} />
export const WordTicker = () => <WordPage B={Ticker} />
// --- (2) toast over a busy page, video, canvas
const toaster = createToaster()
const Answer = () => { const n = useN(40); return <div className="h-40 overflow-hidden rounded-xl bg-blue-700 p-3 text-white">{Array.from({ length: n % 300 }, (_, i) => <span key={i}>word{i} </span>)}</div> }
const ToastPage = ({ B = () => null }: any) => { const [t, set] = useState(false); useEffect(() => { w.act = () => toaster('Message sent', { description: 'To the whole team', duration: 60000 }); w.act2 = () => set((v) => !v) }, []); return <Page><B /><main key={String(t)}><Rows from={t ? 2 : 0} /></main><GlassToaster toaster={toaster} title="News" /></Page> }
export const ToastQuiet = () => <ToastPage />
export const ToastAnswer = () => <ToastPage B={Answer} />
export const ToastFrames = () => <ToastPage B={Frames} />
const useFilm = (video: boolean) => { const c = useRef<HTMLCanvasElement>(null), v = useRef<HTMLVideoElement>(null)
  useEffect(() => { const x = c.current!.getContext('2d')!; const stop = every(0, () => { const q = Math.floor(performance.now() / (w.PACE ?? 400)); x.fillStyle = C[q % 6]; x.fillRect(0, 0, 480, 600); x.fillStyle = 'white'; x.fillRect((performance.now() / 5) % 480, 0, 40, 600) }); if (video) { v.current!.srcObject = c.current!.captureStream(30); v.current!.muted = true; void v.current!.play() } return stop }, [])
  return <><canvas ref={c} width={480} height={600} className={video ? 'absolute -left-[999px]' : 'w-full'} />{video && <video ref={v} muted playsInline className="h-[900px] w-full object-cover" />}</> }
export const FilmVideo = () => <Page>{useFilm(true)}</Page>
export const FilmCanvas = () => <Page>{useFilm(false)}<Rows /></Page>
export const FilmPlayer = () => <Page><Player /><Rows /></Page>
// --- (3) ten parts, a dialog, a popover from it, a toast
export const Ten = () => { const [tab, setTab] = useState('a'); const [open, set] = useState(false); const t = useOn(); useEffect(() => { w.dialog = set; w.toast = () => toaster('Saved', { description: 'All changes are in', duration: 60000 }); w.clear = () => toaster.dismiss() }, []); return <div className="p-4 pt-24"><Bar />
  <div className="mb-4 flex flex-wrap gap-3"><GlassButton onClick={() => set(true)}>Edit</GlassButton><GlassInput aria-label="Name" placeholder="Name" /><GlassSelect label="Port" className="w-44" defaultValue="a" options={['a', 'b', 'c'].map((value) => ({ value, label: 'Port ' + value }))} /></div>
  <div className="mb-4"><GlassTabs aria-label="View" value={tab} onValueChange={setTab} options={[{ value: "a", label: "Day" }, { value: "b", label: "Week" }]} /></div>
  <GlassPanel className="mb-4 flex gap-3 p-4"><GlassButton>On a panel</GlassButton><Switch aria-label="Sound" /><span>Sound</span></GlassPanel>
  <Rows from={t ? 2 : 0} n={6} /><Pin />
  <GlassDialog open={open} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Edit the order</GlassDialogTitle><p>Anyone with the link can read it.</p><GlassPopover><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>More to say</GlassPopoverTitle><p>One line of words, and another.</p></GlassPopoverContent></GlassPopover></GlassDialogContent></GlassDialog>
  <GlassToaster toaster={toaster} title="News" /></div> }
// ordinary words: a board of departures whose cells become others while a race clock, an answer in one text, or a price runs
const Plain = ({ B, size = 'text-base', dark }: any) => { const t = useOn(); return <Page><B /><ul className={'mt-2 ' + size}>{Array.from({ length: 30 }, (_, i) => <li key={i} className="flex h-10 items-center justify-between border-b border-black/10 font-medium"><span>{t ? ['Svaneti by night train', 'Lofoten by boat', 'Oaxaca, all food'][i % 3] : ['Bus', 'Tram 4', 'Ferry'][i % 3]}</span><span>{t ? 'Cancelled' : '09:3' + (i % 10)}</span></li>)}</ul></Page> }
const Run = () => { const [r, set] = useState(false); useEffect(() => { const t = setTimeout(() => set(true), 500); const s = setInterval(() => w.STOP && set(false), 50); return () => { clearTimeout(t); clearInterval(s) } }, []); return <GlassStopwatch aria-label="Run" running={r} onRunningChange={set} /> }
const OneText = () => { const n = useN(40); return <p className="h-24 overflow-hidden rounded-xl bg-blue-700 p-3 text-white">{'harbour '.repeat(n % 300)}</p> }
export const PlainQuiet = () => <Plain B={() => null} />
export const PlainFrames = () => <Plain B={Frames} />
export const PlainTenths = () => <Plain B={Tenths} />
export const PlainWatch = () => <Plain B={Run} />
export const PlainText = () => <Plain B={OneText} />
export const PlainBigText = () => <Plain B={OneText} size="text-3xl" />
const Mixed = () => { const n = useN(50); return <Page><div className="h-60 overflow-hidden">{Array.from({ length: 20 }, (_, i) => <p key={n + i} className={n % 2 ? 'text-red-600' : ''} style={{ opacity: 0.5 + (n % 5) / 10 }}>Line {n + i}</p>)}</div><p>{n}</p><img src={`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="${C[n % 6]}"/></svg>`)}`} /><Rows /></Page> }
export const PileMixed = () => <Mixed />
/** a menu of glass that comes and goes */
export const PileGlass = () => { const n = useN(400); return <Page>{n % 2 ? <GlassPanel className="p-4"><GlassButton>Here {n}</GlassButton></GlassPanel> : <GlassCard className="p-4">There {n}</GlassCard>}<Rows /></Page> }
/** a feed whose rows fade by a style (as Motion writes it) and go, for as long as it is open */
const Feed = () => { const n = useN(50); return <Page><ul className="h-60 overflow-hidden">{Array.from({ length: 20 }, (_, i) => <li key={n + i}><p style={{ opacity: 1 - i / 25 }}>Line {n + i}</p></li>)}</ul><Rows /></Page> }
export const PileFeed = () => <Feed />
