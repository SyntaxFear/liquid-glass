import { useState, type ReactNode } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
export const parts = () => new URLSearchParams(location.search).get('d')!.split('/')
export const lang = () => new URLSearchParams(location.search).get('lang') ?? 'en'
const Beside = () => <div className="rounded-2xl bg-current/5 p-3 text-sm">Beside it</div>
/** `one(cls)` draws the component with that class. */
export function Places({ place, one }: { place: string; one: (cls?: string) => ReactNode }) {
  const [tab, setTab] = useState('a')
  if (place === 'own') return <div className="p-4">{one()}</div>
  if (place === 'full') return <div className="p-4">{one('w-full')}</div>
  if (place === 'head') return <header className="flex items-center justify-between gap-4 p-4"><b>Harbour</b>{one()}</header>
  if (place === 'headfull') return <header className="p-4"><h1 className="text-2xl">Harbour</h1>{one('w-full')}</header>
  if (place === 'end') return <div className="flex justify-end gap-3 p-4"><span>Left</span>{one()}</div>
  if (place === 'grid2') return <div className="grid grid-cols-2 gap-4 p-4">{one()}{one()}</div>
  if (place === 'grid3') return <div className="grid grid-cols-3 gap-4 p-4">{one()}<Beside />{one()}</div>
  if (place === 'side') return <div className="flex min-h-dvh"><aside className="w-[280px] shrink-0 border-e border-black/10 p-4">{one()}</aside><main className="min-w-0 flex-1 p-4">Main</main></div>
  if (place === 'photo') return <div className="min-h-dvh p-6" style={{ background: 'url(/photo.jpg), linear-gradient(120deg,#0a84ff,#ff9f0a 50%,#111)' }}>{one()}</div>
  if (place === 'corner') return <div className="h-[2200px]"><div className="fixed end-3 bottom-3 max-w-[calc(100vw-1.5rem)]">{one()}</div></div>
  if (place === 'tab') return <div className="flex flex-col gap-4 p-4"><button data-later="" onClick={() => setTab(tab === 'a' ? 'b' : 'a')}>other tab</button><div hidden={tab === 'a'}>{one('w-full')}</div></div>
  if (place === 'dialog') return <div className="p-4"><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Titel</GlassDialogTitle><div className="-mx-3 min-h-0 overflow-y-auto px-3">{one('w-full')}</div></GlassDialogContent></GlassDialog></div>
  if (place === 'sheet') return <div className="p-4"><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Titel</GlassSheetTitle><div className="-mx-3 min-h-0 overflow-y-auto px-3">{one('w-full')}</div></GlassSheetContent></GlassSheet></div>
  return <div className="p-4">{one()}</div>
}
void GlassTabs; void GlassButton
