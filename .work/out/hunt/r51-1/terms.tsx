import { useRef, useState } from 'react'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const text = Array.from({ length: 20 }, (_, i) => <p key={i} className="mb-3">{i + 1}. The camera looks where you point it, and keeps what it sees until the month you chose.</p>)
const Page = ({ children }: any) => <div className="h-[1500px] p-6">{children}</div>
const S = ({ children }: any) => <Page><GlassSheet><GlassSheetTrigger>Terms</GlassSheetTrigger><GlassSheetContent className="h-[80vh]"><GlassSheetTitle>The terms</GlassSheetTitle>{children}<GlassSheetFooter><GlassSheetClose variant="solid">I agree</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet></Page>
export const Top = () => <S><GlassScrollProgress className="absolute" /><GlassSheetBody>{text}</GlassSheetBody></S>
export const Box = () => <S><div className="relative flex min-h-0 flex-col"><GlassSheetBody>{text}</GlassSheetBody><GlassScrollProgress className="absolute" /></div></S>
export function From() { const r = useRef<HTMLDivElement>(null); return <S><GlassScrollProgress from={r} className="absolute" /><GlassSheetBody><div ref={r}>{text}</div></GlassSheetBody></S> }
export const Inside = () => <S><GlassSheetBody><GlassScrollProgress className="sticky top-0" />{text}</GlassSheetBody></S>
export const Dia = () => <Page><GlassDialog><GlassDialogTrigger>Terms</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>The terms</GlassDialogTitle><div className="relative"><div className="h-80 overflow-y-auto">{text}</div><GlassScrollProgress className="absolute" /></div></GlassDialogContent></GlassDialog></Page>
