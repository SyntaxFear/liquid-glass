'use client'
import { Suspense, lazy, useState } from 'react'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
const mods = (import.meta as any).glob('../../src/docs/demos/*.tsx') as Record<string, () => Promise<any>>
const made: Record<string, any> = {}
const get = (id: string) => (made[id] ??= lazy(mods[`../../src/docs/demos/${id}.tsx`] as any))
const w = globalThis as any; w.ids = Object.keys(mods).map((k) => k.split('/').pop()!.slice(0, -4))
const tabs = ['Home', 'Search', 'Saved', 'Me'].map((l) => ({ value: l, label: l, icon: <b>{l[0]}</b> }))
export const App = () => { const [id, set] = useState(''); w.show = set; const D = id ? get(id) : () => null
  return <><header className="sticky top-0 z-30 h-14 bg-white/90 p-4 dark:bg-black/80" data-head="">App</header><main className="overflow-x-clip px-4 pb-28"><div className="h-[600px]">Above</div><div data-inside=""><Suspense fallback="…"><D key={id} /></Suspense></div><div className="h-[1600px]">Below</div></main><div className="fixed inset-x-0 bottom-4 z-30 flex justify-center" data-foot=""><GlassTabBar items={tabs as any} aria-label="App" /></div></> }
void GlassNavbar
