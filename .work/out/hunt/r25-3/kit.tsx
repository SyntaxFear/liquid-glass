import { useState, type ReactNode } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
type P = { of: (w: string, i: number) => ReactNode }
const PHOTO = 'linear-gradient(120deg,#0f3b57,#e9a15b 45%,#f7e3c0 60%,#27543a)'
/** Every ordinary place on one page. */
export function Everywhere({ of }: P) {
  return (
    <div className="flex flex-col gap-8 pb-10">
      <header data-spot="header-full" className="flex items-center gap-3 border-b border-current/15 p-3"><b>Acme</b>{of('w-full', 0)}</header>
      <header data-spot="header-own" className="flex items-center justify-between gap-3 border-b border-current/15 p-3"><b>Acme</b>{of('', 1)}</header>
      <div data-spot="row-end" className="flex items-center gap-3"><span className="flex-1">Some words that take the room there is</span>{of('', 2)}</div>
      <div data-spot="grid2" className="grid grid-cols-2 gap-4">{of('w-full', 3)}{of('', 4)}</div>
      <div data-spot="grid3" className="grid grid-cols-3 gap-4">{of('w-full', 5)}{of('', 6)}<p>beside</p></div>
      <div className="flex gap-4"><aside data-spot="sidebar" className="w-[280px] shrink-0 border-e border-current/15 p-3">{of('w-full', 7)}</aside><p>main</p></div>
      <div data-spot="photo" className="flex justify-center p-8" style={{ background: PHOTO }}>{of('', 8)}</div>
      <GlassPanel data-spot="panel" className="p-4">{of('w-full', 9)}</GlassPanel>
      <div data-spot="corner" className="flex justify-end">{of('', 10)}</div>
    </div>
  )
}
/** A tab opened later: one that is in the page and hidden, and one that comes. */
export function LaterTab({ children }: { children: ReactNode }) {
  const [tab, setTab] = useState<'a' | 'b' | 'c'>('a')
  return <div className="flex flex-col gap-4"><GlassTabs aria-label="Tabs" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'First' }, { value: 'b', label: 'Second' }, { value: 'c', label: 'Third' }]} /><div hidden={tab !== 'b'} data-spot="hidden">{children}</div>{tab === 'c' && <div data-spot="comes">{children}</div>}</div>
}
// classes of the patches, for Tailwind to see: grid-cols-[repeat(auto-fit,minmax(5.25rem,1fr))] max-w-24 px-0.5
