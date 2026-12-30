import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import type { ReactNode } from 'react'
const L = ['Trips', 'Places', 'Journal', 'About us', 'Prices']
function N({ children, name = 'Wayfare', scale = '' }: { children?: ReactNode; name?: string; scale?: string }) {
  return <div className={scale}><GlassNavbar><GlassNavbarBrand href="#">{name}</GlassNavbarBrand><GlassNavbarLinks>{L.map((n, i) => <GlassNavbarLink key={n} href="#" current={!i}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>{children && <GlassNavbarActions>{children}</GlassNavbarActions>}</GlassNavbar><main id="main" className="h-[90rem]" /></div>
}
export const Plain = () => <N />
export const Long = () => <N name="Wayfare Travel and Holidays by the Sea"><GlassButton size="sm">Sign in</GlassButton></N>

export const Search = () => <N><GlassSearch layers={[{ value: "a", label: "Pages", items: [{ value: "t", label: "Trips" }] }] as any} label="Search" /><GlassAvatar name="Nino Beridze" /></N>
export const Shrinks = () => <N><GlassInput aria-label="Search" placeholder="Search" /><GlassAvatar name="Nino Beridze" /></N>
export const Text = () => <N><span className="min-w-0 truncate">nino.beridze@wayfare-travel.example</span><GlassButton size="sm">Sign out</GlassButton></N>
export const User = () => <N><GlassThemeSwitcher /><GlassLanguageSwitcher languages={['en', 'de', 'ar']} defaultValue="en" /></N>
export const Scaled = () => <N scale="scale-75 origin-top"><GlassButton size="sm">Sign in</GlassButton></N>
export const Zoomed = () => <N scale="[zoom:1.25]"><GlassButton size="sm">Sign in</GlassButton></N>
