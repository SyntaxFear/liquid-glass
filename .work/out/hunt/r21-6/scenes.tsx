import { useState } from 'react'
import { createDrawerController, GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassToaster, toast, createToaster } from '@/components/liquid-glass/glass-toast'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
const w = window as any
const log = (...a: any[]) => { (w.log ??= []).push(a.join(' ')) }
const side = createDrawerController()
export const Sheets = () => <div className="flex flex-wrap gap-2">
  <button>before</button>
  <GlassSheet onOpenChange={(o, d) => log('a', o, d.reason, d.returnValue)}><GlassSheetTrigger>A</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Plain</GlassSheetTitle><p>Words to pull by</p><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose value="go" variant="solid" action={() => new Promise((r) => setTimeout(r, 600))}>Go</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
  <GlassSheet dismissible={false} onOpenChange={(o, d) => log('b', o, d.reason)} onDismissAttempt={(d) => log('try', d.reason)}><GlassSheetTrigger>B</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Stays</GlassSheetTitle><GlassSheetClose>Bye</GlassSheetClose></GlassSheetContent></GlassSheet>
  <GlassSheet modal={false} side="end"><GlassSheetTrigger>C</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Beside</GlassSheetTitle><GlassSheetClose>Bye</GlassSheetClose></GlassSheetContent></GlassSheet>
  <GlassSheet onOpenChange={(o, d) => log('d', o, d.reason, d.returnValue)}><GlassSheetTrigger>D</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Form</GlassSheetTitle><form method="dialog" className="flex flex-col gap-2"><GlassSheetBody><input required aria-label="Name" /></GlassSheetBody><GlassSheetFooter><GlassSheetClose type="submit" value="saved" variant="solid">Save</GlassSheetClose></GlassSheetFooter></form></GlassSheetContent></GlassSheet>
  <GlassSheet snapPoints={[0.4, 200, 'content']}><GlassSheetTrigger>E</GlassSheetTrigger><GlassSheetContent className="h-[80dvh]"><GlassSheetTitle>Steps</GlassSheetTitle></GlassSheetContent></GlassSheet>
  <GlassSheet controller={side}><GlassSheetContent dim={0}><GlassSheetTitle>Remote</GlassSheetTitle><GlassSheetClose>Bye</GlassSheetClose></GlassSheetContent></GlassSheet><button onClick={() => side.open()}>F</button>
</div>
export const Win = () => { const [n, s] = useState(0); return <div className="h-40"><button onClick={() => s(n + 1)}>page {n}</button><GlassFloatingWindow title="Layer" storageKey="win-t" onOpenChange={(o) => log('open', o)} onMinimizedChange={(m) => log('min', m)}><p>Inside</p><input aria-label="in" /><form method="dialog"><button>Send</button></form></GlassFloatingWindow></div> }
export const Snap = () => <div><GlassFloatingWindow title="Snap" snap corner="top-end"><p>Inside</p></GlassFloatingWindow></div>
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><rect width="1600" height="1000" fill="${c}"/><circle cx="400" cy="400" r="200" fill="white"/></svg>`)}`
export const Light = () => <GlassLightbox defaultIndex={1} onOpenChange={(o, d) => log('open', o, d.reason)} onIndexChange={(i) => log('index', i)}><div className="grid w-80 grid-cols-3 gap-2">{['red', 'green', 'blue'].map((c) => <GlassLightboxImage key={c} src={pic(c)} alt={c} caption={'The ' + c} className="aspect-square" />)}<GlassLightboxImage src="/none.png" alt="gone" className="aspect-square" /></div></GlassLightbox>
export const Tour = () => { const [o, s] = useState(false); return <div className="flex flex-col gap-8"><button onClick={() => s(true)}>go</button><button id="t1">one</button><button id="t2" onClick={() => log('pressed two')}>two</button><GlassTour open={o} onOpenChange={(x) => { log('open', x); s(x) }} onStepChange={(i) => log('step', i)} onFinish={() => log('finish')} steps={[{ title: 'Hello' }, { target: '#t1', title: 'One', content: 'c' }, { target: '#nope', title: 'None' }, { target: '#t2', title: 'Two', interactive: true }, { target: '#t1', title: 'x4' }, { target: '#t1', title: 'x5' }, { target: '#t1', title: 'x6' }]} /></div> }
export const Kept = () => <div><button id="k1">k</button><GlassTour storageKey="kept-t" onOpenChange={(x) => log('open', x)} steps={[{ target: '#k1', title: 'Kept' }]} /></div>
const two = createToaster()
export const Toasts = () => { w.toast = toast; w.two = two; w.log_ = log; return <div><button>page</button><GlassToaster title="News" /><GlassToaster toaster={two} side="bottom" aria-label="Second" /></div> }
export const Alerts = () => { const [s, set] = useState(0); return <div className="flex w-96 flex-col gap-4"><button onClick={() => set(s + 1)}>next</button><GlassAlert tone="red" title="There first">x</GlassAlert><GlassAlert dismissible onOpenChange={(o) => log('alert', o)} title="Shut me">Body</GlassAlert><p>under</p>{s > 0 && <GlassAlert tone="orange" title="Late" />}{s > 0 && <GlassAlert tone="blue" title="Late blue" actions={<GlassAlertAction>Do</GlassAlertAction>} />}</div> }
export const Ban = () => <div className="w-full"><GlassBanner dismissible storageKey="ban-t" onOpenChange={(o) => log('ban', o)}>News today</GlassBanner><GlassBanner dismissible messages={[{ text: 'Number one' }, { text: 'Number two', action: <a href="#x">link two</a> }]} interval={1500} /><GlassBanner messages={[]}>nothing</GlassBanner></div>
export const Small = () => { const [v, s] = useState(100); return <div className="flex flex-col gap-4 w-96"><button onClick={() => s(v === 100 ? 40 : 100)}>flip</button>
  <Progress label="Up" value={v} /><Progress ariaLabel="Name" indeterminate /><GlassProgressCircle label="Ring" value={v} celebrate /><GlassProgressCircle aria-label="Three" size="xs" value={3} max={8} format={(x: number) => `${x} of 8`} /><GlassProgressCircle size="lg" aria-label="Goals" rings={[{ label: 'Steps', value: 50 }, { label: 'Food', value: 20 }]} /><GlassProgressCircle size="sm" segments={14} aria-label="s14" value={50} /><GlassProgressCircle size="sm" segments={15} aria-label="s15" value={50} />
  <GlassSpinner label="Looking" showLabel /><GlassSpinner delay={5000} label="Later" /><GlassStatusDot tone="green" label="Well" /><GlassStatusDot count={120} label="Many" /><GlassStatusDot count={5} /><GlassStatusDot tone="red" />
  <GlassSkeleton lines={3} data-a="" /><GlassSkeleton shape="circle" data-a="" /><GlassSkeleton shape="block" data-a="" /><GlassSkeleton loading={v !== 100} label="Trip"><b>came</b></GlassSkeleton>
  <GlassEmptyState title="E" /><GlassEmptyState kind="search" title="S" size="lg" /><GlassEmptyState kind="error" title="R" size="sm" /><div className="relative"><GlassBadge>New</GlassBadge></div></div> }
const bar = createLoadingBar()
export const Bar = () => { w.bar = bar; const [l, s] = useState(false); return <div><GlassTopLoadingBar controller={bar} /><button onClick={() => s(!l)}>x</button></div> }
export const Tab = () => <div className="flex w-[420px] flex-col gap-4">{(['compact', 'default', 'relaxed'] as const).map((d) => <GlassTable key={d} density={d} stickyHeader stickyColumn aria-label={'T ' + d} className="max-h-40"><GlassTableHeader><GlassTableRow>{'abcdefgh'.split('').map((c) => <GlassTableHead key={c}>Column {c}</GlassTableHead>)}</GlassTableRow></GlassTableHeader><GlassTableBody>{[1, 2, 3, 4, 5, 6].map((r) => <GlassTableRow key={r} selected={r === 2}>{'abcdefgh'.split('').map((c) => <GlassTableCell key={c}>{c + r}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody></GlassTable>)}</div>
