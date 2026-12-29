import type { ReactNode } from 'react'
import { useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
export const PHOTO = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="none"><defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#ffd28a"/><stop offset=".5" stop-color="#e4573d"/><stop offset="1" stop-color="#1a2d4d"/></linearGradient></defs><path fill="url(#a)" d="M0 0h400v300H0z"/><circle cx="90" cy="80" r="50" fill="#fff"/><circle cx="300" cy="200" r="80" fill="#0b1220"/></svg>')}")`
type M = (cls: string, id: string) => ReactNode
const S = ({ n, c, children }: { n: string; c?: string; children: ReactNode }) => <section data-spot={n} className={`border-b border-black/10 py-4 ${c ?? ''}`}>{children}</section>
/** A component in the ordinary places of one page. */
export const Spots = ({ make }: { make: M }) => {
  const [tab, setTab] = useState('a')
  return (
    <main className="p-4 text-neutral-900 dark:text-white">
      <S n="head-own"><header className="flex items-center justify-between gap-4"><h2 className="font-semibold">Overview</h2>{make('', 'head')}</header></S>
      <S n="full">{make('w-full', 'full')}</S>
      <S n="row-end"><div className="flex items-center gap-3"><span>Name</span><div className="ms-auto">{make('', 'row')}</div></div></S>
      <S n="grid2"><div className="grid gap-4 sm:grid-cols-2">{make('w-full', 'g1')}{make('', 'g2')}</div></S>
      <S n="grid3"><div className="grid gap-4 sm:grid-cols-3">{make('w-full', 'h1')}{make('', 'h2')}{make('w-full', 'h3')}</div></S>
      <S n="side"><aside className="w-[280px] p-3">{make('w-full', 'side')}</aside></S>
      <S n="photo"><div className="p-6" style={{ backgroundImage: PHOTO, backgroundSize: 'cover' }}>{make('', 'photo')}</div></S>
      <S n="tab"><GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'First' }, { value: 'b', label: 'Second' }]} />{tab === 'b' && <div className="pt-4">{make('w-full', 'tab')}</div>}</S>
    </main>
  )
}
export const InDialog = ({ make }: { make: M }) => <main className="p-4"><GlassDialog><GlassDialogTrigger>Open dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{make('w-full', 'dialog')}</GlassDialogContent></GlassDialog></main>
export const InSheet = ({ make }: { make: M }) => <main className="p-4"><GlassSheet side="right"><GlassSheetTrigger>Open sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{make('w-full', 'sheet')}</GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Corner = ({ make }: { make: M }) => <main className="h-[1400px] p-4 text-neutral-900 dark:text-white"><div className="fixed end-3 bottom-3">{make('', 'corner')}</div></main>
