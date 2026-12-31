import { Activity, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const C = ['#2f6f8f', '#e8b020', '#c8402f', '#205030', '#7a4fc0', '#111111']
const svg = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="${a}" d="M0 0h900v600H0z"/><path fill="${b}" d="M450 0h450v600H450zM0 0h200v300H0z"/></svg>`)}`
const P1 = svg('#2f6f8f', '#c8402f'), P2 = svg('#e8b020', '#205030')
type P = { on: boolean }
const Row = ({ i, c = '', s }: { i: number; c?: string; s?: any }) => <article className={`mb-3 h-24 rounded-2xl p-4 text-white ${c}`} style={{ background: C[i % 6], ...s }}>Letter {i} from the harbour office</article>
const Rows = ({ n = 14, from = 0 }) => <>{Array.from({ length: n }, (_, i) => <Row key={i + from} i={i + from} />)}</>
const N = [...Array(14).keys()]
/** a height that a script moves frame by frame, as motion libraries do */
const useHeight = (on: boolean, to = 80, ms = 350) => { const r = useRef<HTMLDivElement>(null); useEffect(() => { if (!on) return; const t0 = performance.now(); let f = 0; const go = () => { const t = Math.min(1, (performance.now() - t0) / ms); r.current!.style.height = `${to * t}px`; if (t < 1) f = requestAnimationFrame(go); else r.current!.style.height = 'auto' }; go(); return () => cancelAnimationFrame(f) }, [on]); return r }
const Lazy = ({ on }: P) => { const r = useHeight(on); return <><button>More</button><div ref={r} style={{ height: 0, overflow: 'hidden' }}><p className="h-20">Words</p></div><Rows /></> }
const Presence = ({ on }: P) => { const r = useHeight(on); return <>{on && <div ref={r} style={{ height: 0, overflow: 'hidden' }}><p className="h-20">Words</p></div>}<Rows /></> }
const Waapi = ({ on }: P) => { const r = useRef<HTMLDivElement>(null); useEffect(() => { if (on) r.current!.animate([{ height: '0px' }, { height: '80px' }], { duration: 350, fill: 'forwards' }) }, [on]); return <><div ref={r} className="h-0 overflow-hidden">Words</div><Rows /></> }
const WaapiSort = ({ on }: P) => { const r = useRef<HTMLDivElement>(null); useLayoutEffect(() => { if (on) for (const e of r.current!.children) e.animate([{ transform: 'translateY(108px)' }, { transform: 'none' }], { duration: 350, easing: 'ease-out' }) }, [on]); return <div ref={r}>{(on ? [...N.slice(1), 0] : N).map((i) => <Row key={i} i={i} />)}</div> }
const Font = ({ on }: P) => { useEffect(() => { if (!on) return; const f = new FontFace('Late', 'local("DejaVu Serif"), local("Liberation Mono"), local("DejaVu Sans Mono")', { sizeAdjust: '160%' } as any); f.load().then((x) => document.fonts.add(x), (e) => console.log('font', e)) }, [on]); return <div style={{ fontFamily: 'Late, Arial' }}>{N.map((i) => <p key={i} className="mb-2 p-3 text-2xl text-white" style={{ background: C[i % 6] }}>We come at nine and bring the dog if that is all right with you</p>)}</div> }
const Never = () => { throw (Never as any).p ??= new Promise((r) => setTimeout(r, 400)).then(() => { (Never as any).done = 1 }) }
const Sus = ({ on }: P) => <Suspense fallback={<p className="h-40">Loading</p>}><Rows />{on && !(Never as any).done ? <Never /> : null}</Suspense>
const CheckTabs = () => <div className="group"><input id="ck" type="checkbox" /><div className="group-has-[:checked]:hidden"><Rows /></div><div className="hidden group-has-[:checked]:block"><Rows from={2} /></div></div>
const Ins = ({ on, h }: { on: boolean; h: boolean }) => { const r = useRef<HTMLDivElement>(null); useEffect(() => { if (on) { if (h) r.current!.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<p style="height:100px;background:${C[i % 6]}">x</p>`).join('') } }, [on]); return <div ref={r}><p style={{ height: 800, background: C[2] }}>x</p></div> }
const Shadow = ({ on }: P) => { const r = useRef<HTMLDivElement>(null); useEffect(() => { const s = r.current!.shadowRoot ?? r.current!.attachShadow({ mode: 'open' }); s.innerHTML = `<div style="height:900px;background:${C[on ? 2 : 1]}"></div>` }, [on]); return <div ref={r} /> }
const Auto = ({ on }: P) => { useEffect(() => { if (on) { const t = document.getElementById('ta') as HTMLTextAreaElement; t.value = 'a\nb\nc\nd\ne\nf'; t.dispatchEvent(new Event('input')); t.style.height = t.scrollHeight + 'px' } }, [on]); return <><textarea id="ta" rows={1} className="block w-full border" /><Rows /></> }
export const T: Record<string, (p: P) => ReactNode> = {
  // added, taken away
  addTop: ({ on }) => <>{on && <p className="h-14">New</p>}<Rows /></>,
  addRow: ({ on }) => <>{(on ? [40, ...N] : N).map((i) => <Row key={i} i={i} />)}</>,
  addDeep: ({ on }) => <div><div><ul>{on && <li className="h-14">New</li>}</ul></div><Rows /></div>,
  filter: ({ on }) => <>{N.filter((i) => !on || i % 3 === 1).map((i) => <Row key={i} i={i} />)}</>,
  swap: ({ on }) => (on ? <section key="b"><Rows from={2} /></section> : <section key="a"><Rows /></section>),
  html: ({ on }) => <Ins on={on} h />,
  text: ({ on }) => <>{N.map((i) => <p key={i} className="mb-3 text-3xl font-bold">{on ? 'Hafen und Zimmer am Wasser' : 'Rooms'}</p>)}</>,
  textGrow: ({ on }) => <><p className="text-2xl">{on ? 'We come at nine and bring the dog if that is all right with you, or a bit later. And we have two boats.' : 'We'}</p><Rows /></>,
  shadow: Shadow,
  suspense: Sus,
  // moved
  sort: ({ on }) => <>{(on ? [...N].reverse().concat(20) : N).map((i) => <Row key={i} i={i} />)}</>,
  sortWaapi: WaapiSort,
  orderClass: ({ on }) => <div className="flex flex-col">{N.map((i) => <Row key={i} i={i} c={on && i === 0 ? 'order-last' : ''} />)}</div>,
  orderStyle: ({ on }) => <div className="flex flex-col">{N.map((i) => <Row key={i} i={i} s={{ order: on ? -i : i }} />)}</div>,
  moveClass: ({ on }) => <div className={on ? '-translate-y-12' : ''}><Rows /></div>,
  moveClassFade: ({ on }) => <div className={`transition-transform duration-500 ${on ? '-translate-y-12' : ''}`}><Rows /></div>,
  moveStyle: ({ on }) => <div style={{ transform: on ? 'translateY(-50px)' : undefined }}><Rows /></div>,
  moveStyleFade: ({ on }) => <div className="transition-transform duration-500" style={{ transform: on ? 'translateY(-50px)' : undefined }}><Rows /></div>,
  topStyle: ({ on }) => <div className="relative" style={{ top: on ? -50 : 0 }}><Rows /></div>,
  marginClass: ({ on }) => <div className={on ? 'mt-12' : ''}><Rows /></div>,
  // sized
  heightClass: ({ on }) => <>{N.map((i) => <article key={i} className={`mb-3 rounded-2xl ${on ? 'h-12' : 'h-24'}`} style={{ background: C[i % 6] }} />)}</>,
  heightStyle: ({ on }) => <>{N.map((i) => <article key={i} className="mb-3 rounded-2xl" style={{ background: C[i % 6], height: on ? 50 : 96 }} />)}</>,
  heightStyleFade: ({ on }) => <><div className="transition-[height] duration-500" style={{ height: on ? 60 : 0 }} /><Rows /></>,
  heightLoop: Lazy,
  heightLoopNew: Presence,
  heightWaapi: Waapi,
  autoGrow: Auto,
  gridFold: ({ on }) => <><div className={`grid transition-[grid-template-rows] duration-300 ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><p className="h-16">More</p></div></div><Rows /></>,
  sameSum: ({ on }) => <div className="flex h-[900px] flex-col"><div style={{ background: C[1], flex: on ? 9 : 1 }} /><div style={{ background: C[2], flex: 1 }} /></div>,
  details: ({ on }) => <><details open={on}><summary>More</summary><p className="h-14">Words</p></details><Rows /></>,
  // shown, hidden
  hiddenClass: ({ on }) => <>{[0, 1].map((k) => <section key={k} className={+on === k ? '' : 'hidden'}><Rows from={k * 2} /></section>)}</>,
  hiddenAttr: ({ on }) => <>{[0, 1].map((k) => <section key={k} hidden={+on !== k}><Rows from={k * 2} /></section>)}</>,
  hiddenStyle: ({ on }) => <>{[0, 1].map((k) => <section key={k} style={{ display: +on === k ? '' : 'none' }}><Rows from={k * 2} /></section>)}</>,
  hiddenStyleTall: ({ on }) => <>{[0, 1].map((k) => <section key={k} style={{ display: +on === k ? '' : 'none' }}><Rows from={k * 2} n={14 - k * 5} /></section>)}</>,
  activity: ({ on }) => <>{[0, 1].map((k) => <Activity key={k} mode={+on === k ? 'visible' : 'hidden'}><section><Rows from={k * 2} n={14 - k * 5} /></section></Activity>)}</>,
  invisible: ({ on }) => <div className={on ? 'invisible' : ''}><Rows /></div>,
  fadeClass: ({ on }) => <div className={`transition-opacity duration-500 ${on ? 'opacity-20' : ''}`}><Rows /></div>,
  checked: CheckTabs,
  dataState: ({ on }) => <>{[0, 1].map((k) => <section key={k} data-state={+on === k ? 'active' : 'inactive'} className="data-[state=inactive]:hidden"><Rows from={k * 2} /></section>)}</>,
  dataOpen: ({ on }) => <><div data-open={on || undefined} className="hidden data-open:block"><p className="h-14">Words</p></div><Rows /></>,
  ariaExpanded: ({ on }) => <><button aria-expanded={on} className="peer">More</button><div className="hidden peer-aria-expanded:block"><p className="h-14">Words</p></div><Rows /></>,
  ariaHidden: ({ on }) => <><div aria-hidden={!on} className="aria-hidden:hidden"><p className="h-14">Words</p></div><Rows /></>,
  // coloured
  bgClass: ({ on }) => <>{N.map((i) => <p key={i} className={`mb-3 h-24 ${on ? 'bg-red-500' : 'bg-neutral-200'}`} />)}</>,
  bgClassFade: ({ on }) => <>{N.map((i) => <p key={i} className={`mb-3 h-24 transition-colors duration-700 ${on ? 'bg-red-500' : 'bg-neutral-200'}`} />)}</>,
  bgStyle: ({ on }) => <>{N.map((i) => <p key={i} className="mb-3 h-24" style={{ background: on ? C[2] : C[1] }} />)}</>,
  bgStyleOne: ({ on }) => <div className="h-[900px]" style={{ background: on ? C[2] : C[1] }} />,
  bgStyleFade: ({ on }) => <div className="h-[900px] transition-colors duration-500" style={{ background: on ? C[2] : C[1] }} />,
  bgVar: ({ on }) => <div style={{ '--b': on ? C[2] : C[1] } as any}><div className="h-[900px] bg-(--b)" /></div>,
  bgData: ({ on }) => <div data-tone={on ? 'warm' : 'cool'} className="h-[900px] bg-sky-300 data-[tone=warm]:bg-red-500" />,
  bgRule: ({ on }) => <><style>{`.rr{background:${on ? C[2] : C[1]}}`}</style><div className="rr h-[900px]" /></>,
  bgAnim: ({ on }) => <><style>{'@keyframes hh{to{background:#c8402f}}'}</style><div className="h-[900px]" style={{ background: C[1], animation: on ? 'hh .5s forwards' : undefined }} /></>,
  gradStyle: ({ on }) => <div className="h-[900px]" style={{ backgroundImage: on ? 'linear-gradient(#c8402f,#205030)' : 'linear-gradient(#e8b020,#2f6f8f)' }} />,
  svgFill: ({ on }) => <svg width="440" height="900"><rect width="440" height="900" fill={on ? C[2] : C[1]} /></svg>,
  // pictures
  imgSrc: ({ on }) => <img src={on ? P2 : P1} alt="" className="h-[900px] w-full object-cover" />,
  imgLate: ({ on }) => <><img src={on ? P1 : undefined} alt="" className="w-full" /><Rows /></>,
  imgFade: ({ on }) => <div className="relative h-[900px]">{[P1, P2].map((s, k) => <img key={k} src={s} alt="" className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${+on === k ? '' : 'opacity-0'}`} />)}</div>,
  bgUrlStyle: ({ on }) => <div className="h-[900px] bg-cover" style={{ backgroundImage: `url("${on ? P2 : P1}")` }} />,
  font: Font,
  // the page's own letters, by the page's own css, come late (a rule that names a file)
  fontFace: ({ on }) => <><style>{on ? '@font-face{font-family:Late;src:local("DejaVu Serif"),local("DejaVu Sans Mono"),local("Liberation Mono");size-adjust:160%}' : ''}</style><div style={{ fontFamily: 'Late, Arial' }}>{N.map((i) => <p key={i} className="mb-2 p-3 text-2xl text-white" style={{ background: C[i % 6] }}>We come at nine and bring the dog if that is all right with you</p>)}</div></>,
  // covered, uncovered
  coverOn: ({ on }) => <div className="relative"><Rows />{on && <div className="absolute inset-0 bg-[#7a4fc0]" />}</div>,
  coverOff: ({ on }) => <div className="relative"><Rows />{!on && <div className="absolute inset-0 bg-[#7a4fc0]" />}</div>,
  coverClass: ({ on }) => <div className="relative"><Rows /><div className={`absolute inset-0 bg-[#7a4fc0] ${on ? 'hidden' : ''}`} /></div>,
  coverFade: ({ on }) => <div className="relative"><Rows /><div className={`absolute inset-0 bg-[#7a4fc0] transition-opacity duration-500 ${on ? 'opacity-0' : ''}`} /></div>,
}
const Bar = () => <GlassCard className="flex w-72 items-center gap-3 p-3"><span>3 chosen</span><GlassButton>Archive</GlassButton></GlassCard>
const G: Record<string, (p: { children: ReactNode }) => ReactNode> = {
  flow: ({ children }) => <div className="relative h-[600px] w-[480px] overflow-hidden"><div className="absolute inset-0">{children}</div><div className="relative p-4 pt-[440px]"><Bar /></div></div>,
  fixed: ({ children }) => <div><main className="w-[480px] p-4">{children}</main><div className="fixed bottom-4 left-4 z-10"><Bar /></div></div>,
  sticky: ({ children }) => <div><main className="w-[480px] p-4">{children}</main><div className="sticky bottom-4 z-10 px-4"><Bar /></div></div>,
  over: ({ children }) => <div className="relative h-screen"><main className="h-full w-[480px] overflow-auto"><div className="p-4">{children}</div></main><div className="absolute bottom-4 left-4 z-10"><Bar /></div></div>,
  dialog: ({ children }) => { const r = useRef<HTMLDialogElement>(null); useEffect(() => { if (!r.current!.open) r.current!.showModal() }, []); return <dialog ref={r} className="m-auto h-[540px] max-h-none w-[480px] max-w-none p-0"><div className="h-full overflow-auto p-4">{children}</div><div className="absolute bottom-4 left-4"><Bar /></div></dialog> },
}
export function All() {
  const [s, set] = useState<{ g: string; c: string; k: number } | null>({ g: 'fixed', c: 'addTop', k: 0 }), [on, setOn] = useState(false)
  useEffect(() => { Object.assign(window, { names: Object.keys(T), show: (g: string, c: string) => { (Never as any).done = 0; (Never as any).p = undefined; scrollTo(0, 0); setOn(false); set((x) => ({ g, c, k: (x?.k ?? 0) + 1 })) }, act: () => { const b = document.getElementById('ck'); if (b) b.click(); setOn(true) } }) }, [])
  if (!s) return null
  const [Place, U] = [G[s.g], T[s.c]]
  return <Place key={s.k}><U on={on} /></Place>
}
