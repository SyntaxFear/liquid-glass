import { useState } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
export { default as Basic } from '@/docs/demos/glass-scroll-progress-basic'
export { default as Article } from '@/docs/demos/glass-scroll-progress-article'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const Long = ({ n = 60 }) => <>{Array.from({ length: n }, (_, i) => <p key={i}>Line {i} of a long set of terms.</p>)}</>
export const Page = () => { const [n, set] = useState(60); w().setN = set; return <><GlassScrollProgress id="l" color="oklch(0.7 0.2 150)" /><Long n={n} /><img id="late" alt="" /></> }
export const Bar = () => <><div className="fixed inset-x-0 top-0 h-14 bg-white/80">Bar</div><GlassScrollProgress id="l" from="article" className="top-14" color="var(--mine)" style={{ ['--mine' as any]: 'rgb(9, 8, 7)' }} /><div className="h-96 pt-20">Before</div><article><Long /></article><div className="h-[1200px]">comments</div></>
export const Box = () => <div className="relative"><div id="b" className="h-96 overflow-y-auto"><Long /></div><GlassScrollProgress id="l" className="absolute" /></div>
export const Area = () => <div className="relative"><GlassScrollArea className="h-96"><Long /></GlassScrollArea><GlassScrollProgress id="l" className="absolute" /></div>
export const Sticky = () => <div id="b" className="h-96 overflow-y-auto"><GlassScrollProgress id="l" className="sticky top-0" /><Long /></div>
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle><div className="relative"><div id="b" className="h-72 overflow-y-auto"><Long /></div><GlassScrollProgress id="l" className="absolute" /></div></GlassDialogContent></GlassDialog>
export const InSheet = () => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassScrollProgress id="l" className="sticky top-0" /><Long n={90} /></GlassSheetContent></GlassSheet>
export const Folds = () => <><GlassScrollProgress id="l" /><GlassAccordion>{[1, 2, 3].map((i) => <GlassAccordionItem key={i} value={`${i}`}><GlassAccordionTrigger>Part {i}</GlassAccordionTrigger><GlassAccordionContent><Long n={40} /></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion><Long n={30} /></>
