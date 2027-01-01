'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'

const Row = ({ n, children }: any) => <div className="relative h-28">{children}<GlassButton size="lg" data-n={n} className="absolute start-10 top-8 w-60">{' '}</GlassButton></div>
const S = ({ children, c = '' }: any) => <svg viewBox="0 0 360 112" className={`block h-28 w-[360px] ${c}`}>{children}</svg>
const P = (p: any) => <path d="M0 56H360" fill="none" stroke="#ff2200" strokeWidth={14} {...p} />
/** Lines that run, as a route on a map or the flow of a pump has them. */
export const Ants = () => <main className="bg-white text-black"><style>{`@keyframes march{to{stroke-dashoffset:-40}}@keyframes march2{to{stroke-dashoffset:-40}}.dash{stroke-dasharray:20 20}.run{stroke-dasharray:20 20;animation:march 40s linear infinite}.parent{animation:march 40s linear infinite}`}</style>
  <Row n="attr"><S><P strokeDasharray="20 20" /></S></Row>
  <Row n="class"><S><P className="dash" /></S></Row>
  <Row n="run"><S><P className="run" /></S></Row>
  <Row n="runattr"><S><P className="parent" strokeDasharray="20 20" /></S></Row>
  <Row n="svgclass"><S c="dash"><P /></S></Row>
  <Row n="gclass"><S><g className="dash"><P /></g></S></Row></main>

export function Lock() { const [locked, set] = useState(false); const [box, setBox] = useState('plain'); const [n, sn] = useState(0)
  return <main className="bg-white pb-[600px]"><GlassNavbar className="sticky top-2 z-40 mx-2" data-bar=""><b className="px-3">Shop</b><button onClick={() => set(!locked)}>toggle</button><button onClick={() => setBox('styled')}>styled</button><button onClick={() => sn(n + 1)}>n{n}</button></GlassNavbar>
    <div className="flex gap-10 p-6 pt-0"><div data-phone="" style={box === 'styled' ? { isolation: 'auto', zIndex: 3, opacity: n ? 1 : undefined } : undefined} className="relative -mt-8 h-[600px] w-[300px] overflow-clip rounded-[48px] bg-[#18a558]">
      <div className="h-full bg-[#18a558] pt-36 text-center"><GlassButton>App</GlassButton><div className="mt-20 h-40 bg-[#e63946]" /></div>
      <div className="absolute inset-x-0 top-20 z-[60] flex justify-center"><GlassDynamicIsland activities={[{ id: 'a', leading: 'T', trailing: '4:10', content: <p>Timer</p>, label: 'Timer' } as any]} /></div>
      <GlassLockScreen inline locked={locked} onLockedChange={set} wallpaper={<div className="size-full bg-[#1b55cf]" />}><p>News</p></GlassLockScreen></div>
      <div className="relative h-60 w-60"><GlassButton className="absolute! -start-24 top-32 w-40" data-over="">Over</GlassButton><button onClick={() => toast('Saved')}>toast</button></div></div><GlassToaster /></main> }

const base = ['p', 'a', 'b', 'c', 'd', 'e', 'f'].map((id, i) => ({ id, group: 'Ward', title: `News ${id}`, time: Date.now() - i * 6e5 - 1000, pinned: id === 'p' }))
export function News() { const [items, set] = useState<any[]>(base); const n = useRef(0)
  return <main className="p-4"><GlassNotificationCenter items={items} onItemsChange={(x: any) => set(x)} />
    <button onClick={() => set((l) => [l[0], { id: `n${++n.current}`, group: 'Ward', title: `New ${n.current}`, time: Date.now() }, ...l.slice(1)])}>between</button>
    <button onClick={() => set((l) => [{ id: `n${++n.current}`, group: 'Ward', title: `New ${n.current}`, time: Date.now() }, ...l])}>above</button>
    <button onClick={() => set([])}>none</button><button onClick={() => set(base)}>back</button></main> }

const mk = (taken: string[]) => ['2027-01-04', '2027-01-05', '2027-01-06', '2027-02-03'].flatMap((d) => ['09:00', '10:00'].map((t) => `${d}T${t}`)).filter((v) => !taken.includes(v))
export function Book() { const [taken, t] = useState<string[]>([]); const [l, sl] = useState(false); const [off, so] = useState(false); const [n, sn] = useState(0); const [v, sv] = useState<any>(null)
  useEffect(() => { const i = setInterval(() => sn((x) => x + 1), 300); return () => clearInterval(i) }, [])
  return <main className="p-4"><GlassBookingSlots slots={mk(taken).map((value) => ({ value, disabled: off && value < '2027-01-05' }))} value={v} onValueChange={sv} loading={l} /><output data-n={n}>{String(v)}</output>
    <div id="ctl" ref={(e) => { (window as any).ctl = { taken: t, load: sl, off: so, v: sv } }} /></main> }

export function Keys() { const [page, sp] = useState(''); const named = useRef<HTMLInputElement>(null)
  return <main className="p-4"><GlassInput aria-label="Page" value={page} onChange={(e: any) => sp(e.target.value)} className="w-72" /><GlassInput ref={named} aria-label="Named" className="w-72" />
    <GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent className="w-[30rem]"><GlassPopoverTitle>Keys</GlassPopoverTitle><GlassVirtualKeyboard size="sm" className="w-full" /></GlassPopoverContent></GlassPopover>
    <GlassDialog><GlassDialogTrigger>Dia</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle><GlassInput aria-label="Inner" /><GlassVirtualKeyboard size="sm" className="w-full" /></GlassDialogContent></GlassDialog>
    <GlassDialog><GlassDialogTrigger>Bare</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle><GlassVirtualKeyboard size="sm" className="w-full" /></GlassDialogContent></GlassDialog>
    <GlassSheet><GlassSheetTrigger>She</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle><GlassInput aria-label="InSheet" /><GlassVirtualKeyboard size="sm" className="w-full" /></GlassSheetContent></GlassSheet>
    <div data-pagekeys="" className="fixed bottom-2 left-2"><GlassVirtualKeyboard size="sm" className="w-[30rem]" /></div></main> }

export const Code = () => <main className="grid w-96 gap-4 p-4"><GlassField><GlassFieldLabel>Labelled</GlassFieldLabel><GlassCodeEditor title="a.ts" defaultValue="1" /></GlassField>
  <GlassField><GlassCodeEditor title="b.ts" defaultValue="1" /></GlassField><GlassField><GlassCodeEditor defaultValue="1" /></GlassField><GlassField><GlassCodeEditor aria-label="Mine" title="d.ts" defaultValue="1" /></GlassField>
  <GlassCodeEditor title="e.ts" defaultValue="1" /><label htmlFor="ce">Plain</label><GlassCodeEditor id="ce" title="f.ts" defaultValue="1" /></main>

const icons = ['Animals', 'Travel', 'Food', 'Work', 'Home'].flatMap((group) => Array.from({ length: 50 }, (_, i) => ({ name: `${group}-${i}`, group, keywords: [], icon: <svg viewBox="0 0 24 24" className="size-5"><circle cx="12" cy="12" r={3 + (i % 8)} /></svg> })))
export function Icons() { const [v, sv] = useState('Work-20'); const [l, sl] = useState<any[]>([]); return <main className="p-4"><GlassIconPanel icons={l} value={v} onValueChange={(x: any) => sv(x)} /><button onClick={() => sl(icons)}>arrive</button><button onClick={() => sl([])}>leave</button></main> }

export function Swap() { const [n, sn] = useState(0); const [w, sw] = useState('Follow'); const [ms, sm] = useState(0)
  useEffect(() => { if (!ms) return; const i = setInterval(() => sn((x) => x + 1), ms); return () => clearInterval(i) }, [ms])
  useEffect(() => { (window as any).sw = { sn, sw, sm } }, [])
  return <main className="p-4"><GlassButton data-a="">Basket {n}</GlassButton><GlassSoftButton data-b="">{`${n} left`}</GlassSoftButton><GlassButton data-c="">{w}</GlassButton><GlassButton data-d="">{`12:${String(n).padStart(2, '0')}`}</GlassButton></main> }
