'use client'
import Lock from '@/docs/demos/glass-lock-screen-basic'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
const Bar = () => <GlassNavbar><GlassNavbarBrand href="#top">Harbour</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a">The app</GlassNavbarLink><GlassNavbarLink href="#b">Prices</GlassNavbarLink></GlassNavbarLinks></GlassNavbar>
/** A page that shows the docs' own phone under a Navbar. */
export const Page = () => <div><Bar /><main className="flex flex-col items-center gap-6 p-6"><h1 className="text-3xl font-semibold">An app for the harbour</h1><Lock /><p className="h-[900px]">More about it.</p></main></div>
/** A phone with a Navbar of its own inside: the lock has to cover that. */
export const Inner = () => <div><Bar /><main className="flex flex-col items-center gap-6 p-6"><div className="relative h-[500px] w-[300px] overflow-clip rounded-[40px] bg-neutral-100"><GlassNavbar className="absolute z-40"><GlassNavbarBrand href="#top">In the phone</GlassNavbarBrand></GlassNavbar><p>Words</p><GlassLockScreen inline /></div><p className="h-[900px]">More about it.</p></main></div>
