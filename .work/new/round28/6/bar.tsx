import { useEffect, useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
const make = (i: number): GlassActivityEntry => ({ id: `${i}`, people: [{ name: `Person ${i}` }], action: 'fed the otters', time: Date.now() - (60 - i) * 36e5 })
const begin = Array.from({ length: 40 }, (_, i) => make(40 - i))
const useFeed = (keeps: boolean) => {
  const [items, set] = useState(begin)
  // What the pages of Navbar and Page Header say: `<html className="scroll-pt-20">`.
  useEffect(() => { (window as any).more = () => set((all) => [make(all.length + 1), ...all]) }, [])
  return <><style>{`html { scroll-padding-top: ${keeps ? '5rem' : '0'} !important }`}</style><GlassActivityFeed aria-label="Activity" hold items={items} /></>
}
export const Navbar = () => <><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction>Share</GlassNavbarAction></GlassNavbarActions></GlassNavbar><main id="main" className="mx-auto max-w-xl p-6">{useFeed(true)}</main></>
export const Header = () => <div className="mx-auto max-w-xl p-6"><GlassPageHeader title="Activity" description="What the crew does" /><main>{useFeed(true)}</main></div>
export const Alone = () => <main className="mx-auto max-w-xl p-6">{useFeed(false)}</main>
export const Box = () => <><GlassNavbar><GlassNavbarBrand href="#">Harbour</GlassNavbarBrand></GlassNavbar><main className="mx-auto max-w-xl p-6"><div data-box="" className="h-96 overflow-y-auto px-4">{useFeed(true)}</div></main></>
