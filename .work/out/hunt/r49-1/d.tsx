import { useState, type ReactNode } from 'react'
import Basic from '@/docs/demos/glass-barcode-scanner-basic'
import Field from '@/docs/demos/glass-barcode-scanner-field'
import List from '@/docs/demos/glass-barcode-scanner-list'
import Goal from '@/docs/demos/glass-confetti-basic'
import Throw from '@/docs/demos/glass-confetti-throw'
import CalcField from '@/docs/demos/glass-calculator-field'
import Files from '@/docs/demos/glass-browser-tabs-files'
import HotList from '@/docs/demos/glass-hotspot-list'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
const say = (...a: any[]) => { ((window as any).heard ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' ')) }
const tabs = ['Home', 'Search', 'Me'].map((l) => ({ value: l, label: l, icon: <b>{l[0]}</b> }))
const lines = (n: number) => Array.from({ length: n }, (_, i) => <p key={i} className="px-4 py-2 text-sm">Line {i + 1} of a page that goes on for a while.</p>)
function App({ children }: { children: ReactNode }) {
  return <div className="-m-4 min-h-screen pb-28"><header className="sticky top-0 z-20 flex h-14 items-center bg-white/90 px-4 font-semibold dark:bg-black/90">My app</header>{lines(3)}<div className="grid grid-cols-1 justify-items-center gap-4 px-4 py-2" data-k="it">{children}</div>{lines(20)}
    <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center"><GlassTabBar items={tabs as any} aria-label="App" onValueChange={(v: any) => say('tab', v)} /></div></div>
}
const InSheet = ({ children }: { children: ReactNode }) => <App><GlassSheet onOpenChange={(o) => say('sheet', o)}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{children}</GlassSheetBody></GlassSheetContent></GlassSheet></App>
const InDialog = ({ children }: { children: ReactNode }) => <App><GlassDialog onOpenChange={(o) => say('dialog', o)}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><div className="-mx-[22px] min-h-0 flex-1 overflow-y-auto overscroll-contain px-[22px]">{children}</div></GlassDialogContent></GlassDialog></App>
export const BasicPage = () => <App><Basic /></App>
export const BasicSheet = () => <InSheet><Basic /></InSheet>
export const BasicDialog = () => <InDialog><Basic /></InDialog>
export const FieldPage = () => <App><Field /></App>
export const ListPage = () => <App><List /></App>
export const ListSheet = () => <InSheet><List /></InSheet>
export const GoalPage = () => <App><Goal /><Throw /></App>
export const CalcF = () => <App><CalcField /></App>
export const FilesPage = () => <App><Files /></App>
export const HotPage = () => <App><HotList /></App>
function Cheer() { const [n, set] = useState(0); return <div className="grid gap-3"><GlassConfetti active={n >= 2}><output data-k="n">{n}</output></GlassConfetti><GlassButton onClick={() => { set((v) => v + 1); say('one') }}>One more</GlassButton><GlassButton onClick={(e) => { say('throw'); void throwConfetti(e.currentTarget) }}>Throw</GlassButton></div> }
export const CheerSheet = () => <InSheet><Cheer /></InSheet>
export const CheerDialog = () => <InDialog><Cheer /></InDialog>
// Real glass, for the pictures.
export const Pic1 = () => <div className="grid gap-4"><CalcField /><GlassHoldButton onConfirm={() => {}}>Hold to delete</GlassHoldButton><Files /></div>
