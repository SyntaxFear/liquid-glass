import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassProse, GlassLink } from '@/components/liquid-glass/glass-typography'
import { GlassAccordion, GlassAccordionClose, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionNext, GlassAccordionPrevious, GlassAccordionTrigger, createAccordionController } from '@/components/liquid-glass/glass-accordion'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels, createResizableController } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassImage, GlassAspectRatio } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassScrollArea, createScrollAreaController } from '@/components/liquid-glass/glass-scroll-area'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

export const kbds = () => <div className="flex gap-4" id="k"><GlassKbd keys="mod++" /><GlassKbd keys="mod+plus" /><GlassKbd keys="f5" /><GlassKbd keys="pageup" /><GlassKbd listen>a</GlassKbd><GlassKbd keys="shift+/" /></div>
const P = () => <><p>One</p><h2 className="text-red-500">Two</h2><p>Three</p><p>Four</p><ul><li>a</li><li>b</li></ul><table><tbody><tr><td><a href="#x">x</a></td></tr></tbody></table><h5>five</h5></>
export const prose = () => <div className="grid gap-4"><GlassProse id="p0"><P /></GlassProse><GlassProse id="p1" className="[--glass-prose-gap:0.4em]"><P /></GlassProse><GlassProse id="p2" className="[--glass-prose-gap:2em]"><P /></GlassProse><GlassProse id="p3" style={{ '--glass-prose-gap': '0.4em' } as any}><P /></GlassProse></div>
const ctl = createAccordionController()
export const acc = () => { const [v, setV] = useState<string[]>(['b']); return <div><p id="v">{v.join()}</p><GlassAccordion controller={ctl} value={v} onValueChange={setV} collapsible={false}><GlassAccordionPrevious /><GlassAccordionNext /><GlassAccordionList>
  {['a', 'b', 'c', 'd'].map((x) => <GlassAccordionItem key={x} value={x} disabled={x === 'c'}><GlassAccordionTrigger>{x === 'a' ? 'A label that is much longer than all the others and has no room for one line in here at all, so it wraps' : 'Item ' + x}</GlassAccordionTrigger><GlassAccordionContent>Text {x} is a little longer than its label.</GlassAccordionContent></GlassAccordionItem>)}
  </GlassAccordionList><GlassAccordionClose /></GlassAccordion></div> }
export const accMulti = () => { const [v, setV] = useState<string[]>(['a', 'b']); return <div><p id="v">{v.join()}</p><GlassAccordion multiple value={v} onValueChange={setV}><GlassAccordionPrevious /><GlassAccordionNext /><GlassAccordionList>
  {['a', 'b', 'c', 'd'].map((x) => <GlassAccordionItem key={x} value={x}><GlassAccordionTrigger>Item {x}</GlassAccordionTrigger><GlassAccordionContent>Text {x}</GlassAccordionContent></GlassAccordionItem>)}
  </GlassAccordionList><GlassAccordionClose /></GlassAccordion></div> }
export const res = () => { const [c] = useState(createResizableController); return <div className="w-full"><button id="i" onClick={() => c.collapse(0) || c.expand(0)}>index</button><button id="n" onClick={() => c.collapse('list') || c.expand('list')}>id</button><button id="r" onClick={() => c.resize('list', 25)}>resize</button>
  <GlassResizablePanels controller={c} className="h-40"><GlassResizablePanel id="list" defaultSize={40} minSize="160px" collapsible className="bg-red-200">a</GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel className="bg-blue-200">b</GlassResizablePanel></GlassResizablePanels></div> }
const svg = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="30" height="20"><path fill="red" d="M0 0h30v20H0z"/></svg>')}`
export const img = () => <div className="w-60"><GlassAspectRatio><GlassImage alt="x" placeholder="tiny/bay.jpg" /></GlassAspectRatio><GlassAspectRatio><GlassImage alt="x" placeholder="/bay.jpg" /></GlassAspectRatio></div>
const vtt = `data:text/vtt,${encodeURIComponent('WEBVTT\n\n00:00.000 --> 00:09.000\nHello')}`
export const caps = () => <div className="grid w-full gap-4"><GlassVideoPlayer id="v1" label="one"><track kind="captions" srcLang="en" label="English" src={vtt} /></GlassVideoPlayer><GlassVideoPlayer id="v2" label="two"><track kind="captions" srcLang="en" label="English" src={vtt} default /></GlassVideoPlayer></div>
export const qr = () => <div className="flex gap-3"><GlassQrCode value="" /><GlassQrCode value={'x'.repeat(2400)} /><GlassQrCode value={'x'.repeat(2331)} /><GlassQrCode value={'x'.repeat(2953)} level="L" /><GlassQrCode value="hi" mark="Hi" download="a.svg" color="#ffff00" background="#222" /></div>
const sc = createScrollAreaController()
export const chat = () => { const [n, setN] = useState(20); return <div className="w-60"><button id="add" onClick={() => setN(n + 3)}>add</button><button id="st" onClick={() => sc.scrollToStart()}>start</button><button id="en" onClick={() => sc.scrollToEnd()}>end</button><GlassScrollArea controller={sc} stickToEnd aria-label="chat" className="h-40">{Array.from({ length: n }, (_, i) => <p key={i}>line {i}</p>)}</GlassScrollArea></div> }
export const cmp = () => { const [v, setV] = useState(50); const [c, setC] = useState<number[]>([]); return <div className="w-96"><p id="v">{v}</p><p id="c">{c.join(' ')}</p><GlassCompareSlider value={v} onValueChange={setV} onValueCommit={(x) => setC((l) => [...l, x])} before={<img src={svg} alt="" />} after={<div className="h-full bg-blue-300" />} className="aspect-[3/2]" /></div> }
export const code = () => <div className="grid w-full gap-3"><GlassCodeBlock id="c1" lang="bash" code={'$ pnpm add x\nadded 1\n$ ls'} /><GlassCodeBlock id="c2" lang="ts" lineNumbers={10} marks="11" code={'\nconst a = 1\nconst b = 2\n\n'} /><GlassCodeBlock id="c3" lang="ts" maxLines={3} code={Array.from({ length: 48 }, (_, i) => 'const x' + i).join('\n')} /></div>
const TURN = { gather: 620, hold: 1, strike: 1, snap: 440, release: 220, run: 2700, tight: 28, curve: 0.12, alpha: 1.1, brightness: 1.15, dim: 1.15, swell: 0.15, tones: 0, soft: 1.2, dusk: 0.09 }
export const turn = () => { const [t, setT] = useState(0); const go = (extra: object) => (e: React.MouseEvent) => { (window as any).t0 = performance.now(); (window as any).r = sweepPage({ ...sweepFrom(e.currentTarget, 'top'), tune: { ...TURN, ...extra }, work: Promise.resolve(), change: () => { (window as any).t1 = performance.now(); flushSync(() => setT((x) => x + 1)) } }) }
  return <div className="flex gap-4 p-20"><button id="doc" onClick={go({})}>as the page has it</button><button id="band" onClick={go({ look: 'band' })}>with look: band</button><p>{t}</p></div> }
export const link = () => <GlassLink href="#x">x</GlassLink>
