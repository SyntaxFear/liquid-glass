// The places every new component is put in by edges.cjs.
import type { ReactNode } from 'react'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
type P = { children: ReactNode }
export const Page = ({ children }: P) => <main className="p-4"><div data-place="">{children}</div></main>
export const Flex = ({ children }: P) => <main className="p-4"><div className="flex items-center gap-3"><span data-beside="">Name</span><div data-place="" className="contents">{children}</div><span data-beside="">after</span></div></main>
export const Column = ({ children }: P) => <main className="p-4"><div data-place="" className="flex h-[600px] w-72 flex-col items-stretch gap-3">{children}</div></main>
export const Grid = ({ children }: P) => <main className="p-4"><div data-place="" className="grid grid-cols-2 gap-3">{children}<span>beside</span></div></main>
export const Panel = ({ children }: P) => <main className="p-4"><GlassPanel className="p-4"><div data-place="">{children}</div></GlassPanel></main>
export const Card = ({ children }: P) => <main className="bg-[#0a84ff] p-6"><GlassCard className="p-5"><div data-place="">{children}</div></GlassCard></main>
export const Dialog = ({ children }: P) => <main className="p-4"><p>Page</p><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><div data-place="">{children}</div></GlassDialogContent></GlassDialog></main>
export const Sheet = ({ children }: P) => <main className="p-4"><p>Page</p><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><div data-place="">{children}</div></GlassSheetContent></GlassSheet></main>
export const Accordion = ({ children }: P) => <main className="p-4"><GlassAccordion defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>Open</GlassAccordionTrigger><GlassAccordionContent><div data-place="" className="w-64">{children}</div></GlassAccordionContent></GlassAccordionItem></GlassAccordion></main>
export const Scrolled = ({ children }: P) => <main className="p-4"><div className="h-80 w-full overflow-auto" data-scroll=""><div className="h-40" /><div data-place="">{children}</div><div className="h-[900px]" /></div></main>
