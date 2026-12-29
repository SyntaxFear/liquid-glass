import { useEffect, useRef, useState } from 'react'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
const w = globalThis as any
const say = (...a: any[]) => { (w.said ??= []).push(a.length > 1 ? a : a[0]) }
const quiet = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000), f = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24], b = [82, 73, 70, 70, ...f(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...f(16), 1, 0, 1, 0, ...f(8000), ...f(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...f(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const paper = (pages: number): any => ({ numPages: pages, getPage: async (n: number) => ({ getViewport: ({ scale }: any) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }), render: ({ canvas }: any) => { const g = canvas.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height); g.fillStyle = '#000'; g.fillText(`Sheet ${n}`, 40, 60); return { promise: Promise.resolve(), cancel() {} } }, getTextContent: async () => ({ items: [], styles: {} }), getAnnotations: async () => [] }), getPageIndex: async () => 0, loadingTask: { destroy() {} } })
const load = async () => paper(12)
const Go = ({ set }: any) => <div>{[1, 2, 3, 5, 9].map((n) => <button key={n} onClick={() => set(n)}>{`Go ${n}`}</button>)}</div>
/** `page` as the place to jump to, and nothing answered. */
export function Jump() { const [t, set] = useState(1); return <><Go set={set} /><GlassPdfViewer src="a" load={load} page={t} aria-label="G" className="h-96" /></> }
/** The same, and what is read goes to a log or a counter of its own. */
export function JumpLog() { const [t, set] = useState(1), [r, setR] = useState(1); return <><Go set={set} /><output>{r}</output><GlassPdfViewer src="a" load={load} page={t} onPageChange={setR} aria-label="G" className="h-96" /></> }
/** The first three are free. */
export function Free() { const [t, set] = useState(1); w.page = t; return <><Go set={set} /><GlassPdfViewer src="a" load={load} page={t} onPageChange={(p) => { say(p); set(Math.min(p, 3)) }} aria-label="G" className="h-96" /></> }
export function Late() { const [t, set] = useState(1); w.page = t; return <><Go set={set} /><GlassPdfViewer src="a" load={load} page={t} onPageChange={(p) => { say(p); setTimeout(() => set(p), 400) }} aria-label="G" className="h-96" /></> }
export function Prompt() { const [t, set] = useState(1); w.page = t; return <><Go set={set} /><GlassPdfViewer src="a" load={load} page={t} onPageChange={(p) => { say(p); set(p) }} aria-label="G" className="h-96" /></> }

const A = quiet(20, 1), A2 = quiet(20, 2), B = quiet(20, 3)
/** The better file of the same song. */
export function Quality() { const [hi, set] = useState(false); return <><button onClick={() => set(!hi)}>HD</button><GlassPlaylist tracks={[{ id: 'a', title: 'Song a', src: hi ? A2 : A, duration: 20 }, { id: 'b', title: 'Song b', src: B, duration: 20 }]} /></> }
const LONG = Array.from({ length: 120 }, (_, i) => `const line${i} = ${i}`).join('\n')
export const Code = () => <><GlassCodeEditor aria-label="Code" lang="ts" defaultValue={LONG} maxRows={10} /></>
export const CodeWhole = () => <GlassCodeEditor aria-label="Code" lang="ts" defaultValue={LONG} maxRows={500} />
export const CodeWrap = () => <GlassCodeEditor aria-label="Code" lang="ts" wrap {...({} as any)} defaultValue={LONG.replace(/line7 /g, 'line7 ' + 'word '.repeat(200))} maxRows={10} />
export function Lang() { const [l, set] = useState('pt'); useEffect(() => { w.lang = (x: string) => { document.documentElement.lang = x; set(x) } }, []); return <GlassLanguageSwitcher languages={['en', 'pt-BR', 'pt-PT', 'de']} onValueChange={(v) => { say(v); document.documentElement.lang = v.slice(0, 2) }} key="k" data-l={l} /> }
export const Theme = () => <><GlassThemeSwitcher options={['light', 'dark']} onValueChange={(v: any) => say(v)} /><GlassThemeSwitcher onValueChange={(v: any) => say(v)} /></>
export function SignIn() { const [e, set] = useState<string>(); return <GlassSignInButtons error={e} onSignIn={async (p: any) => { say(p); set(undefined); await new Promise((r) => setTimeout(r, 150)); if (p === 'google') { set('No account') ; return } throw new Error('x') }}><GlassSignInButton value="google" icon={<i>g</i>}>Google</GlassSignInButton><GlassSignInButton value="apple" icon={<i>a</i>}>Apple</GlassSignInButton></GlassSignInButtons> }
const seat = (b: string) => ['A', 'B'].map((r) => ({ label: r, seats: [1, 2, 3, 4].map((n) => `${b}-${r}${n}`) }))
export function Seats() { const [b, set] = useState('1'), [v, setV] = useState<string[]>([]), [taken, setT] = useState<string[]>([]); w.v = v; w.take = setT; return <><button onClick={() => set(b === '1' ? '2' : '1')}>Other block</button><GlassSeatPicker rows={seat(b) as any} value={v} onValueChange={setV} taken={taken} max={3} /></> }
export function Card() { const [c, set] = useState<any>({ number: '', expiry: '', cvc: '', name: '' }); useEffect(() => { w.set = set }, []); w.c = c; return <GlassCardInput value={c} onValueChange={(x: any) => set(x)} /> }
export function Top() { const [n, set] = useState(1); useEffect(() => { w.n = set }, []); return <div className="relative h-[400px]" ><div data-box="" className="h-full overflow-auto" key="b"><div style={{ height: n * 1500 }}>long</div></div><GlassBackToTop className="absolute" style={{ bottom: 40 }} /></div> }
export const Fab = () => <><GlassFloatingActionButton aria-label="New" style={{ bottom: 100, right: 60 }} actions={[{ label: 'Note', icon: <i>n</i> }, { label: 'File', icon: <i>f</i> }] as any} /><GlassBackToTop after={0} style={{ bottom: 200 }} /><div className="h-[3000px]" /></>
export function Prog() { const [n, set] = useState(3); useEffect(() => { w.n = set }, []); return <div><div className="relative h-80 overflow-auto" data-box=""><GlassScrollProgress className="sticky top-0" />{Array.from({ length: n }, (_, i) => <p key={i} className="h-40">p{i}</p>)}</div></div> }
export function VL() { const [items, set] = useState(Array.from({ length: 300 }, (_, i) => ({ id: i % 250, t: `Row ${i}` }))); useEffect(() => { w.items = set }, []); const F: any = GlassVirtualList; return <F aria-label="R" className="h-80" items={items} itemKey={(x: any) => x.id} renderItem={(x: any) => <button>{x.t}</button>}>{(x: any) => <button>{x.t}</button>}</F> }
export const Keypad = () => <div className="grid w-40 gap-2"><GlassNumberKeypad aria-label="K" /></div>
void useRef
