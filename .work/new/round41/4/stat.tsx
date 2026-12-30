import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassToolbar } from '@/components/liquid-glass/glass-toolbar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { all } from './parts'
const more: any = {
  Card: (p: any) => <GlassCard {...p}><p className="p-5">Your order, 3 things</p></GlassCard>,
  Panel: (p: any) => <GlassPanel {...p}><p className="p-5">Your order, 3 things</p></GlassPanel>,
  Button: (p: any) => <GlassButton {...p}>Check out</GlassButton>,
  Soft: (p: any) => <GlassSoftButton {...p}>Check out</GlassSoftButton>,
  Input: (p: any) => <GlassInput aria-label="Name" {...p} />,
  Navbar: (p: any) => <GlassNavbar {...p}><b>Harbour</b></GlassNavbar>,
  Tabs: (p: any) => <GlassTabs aria-label="t" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} defaultValue="a" {...p} />,
}
export const One = () => { const [[k, c], set] = useState(['Card', '']); (window as any).put = (k: string, c: string) => set([k, c]); const F = more[k] ?? all[k][1]
  return <main className="p-4"><p className="h-40">Above it</p><F key={k + c} className={c} data-c="" /></main> }
export const Page = () => <main className="mx-auto max-w-2xl p-4"><h1 className="mb-4 text-2xl font-semibold">Your order</h1><p className="mb-6">Three things, there on Friday.</p><GlassCard className="fixed inset-x-4 bottom-4 p-5 md:static"><b>$84</b> to pay</GlassCard><GlassPanel className="mt-6 fixed inset-x-4 top-40 p-5 md:static"><b>Panel</b> to pay</GlassPanel><GlassButton className="mt-6 fixed right-4 bottom-4 md:static">Check out</GlassButton></main>
export const Names = () => <i className="static md:static fixed inset-x-4 bottom-4 sticky top-4 absolute right-4" />
