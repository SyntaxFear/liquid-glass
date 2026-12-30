import { useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const NEWS: GlassNotification[] = [{ id: 'a', title: 'Inès Moreau', description: 'The contract is signed.' }, { id: 'b', title: 'Hollis Grant', description: 'Photos from Saturday' }]
function Page({ size, last, many }: { size?: 'sm' | 'md' | 'lg'; last?: boolean; many?: boolean }) {
  const [at, setAt] = useState('Trips'), [news, setNews] = useState<readonly GlassNotification[]>(many ? Array.from({ length: 120 }, (_, i) => ({ id: `${i}`, title: `News ${i}` })) : NEWS)
  Object.assign(window as any, { setNews, NEWS })
  return (
    <>
      <GlassNavbar>
        <GlassNavbarBrand href="#">Wayfare</GlassNavbarBrand>
        <GlassNavbarLinks>{['Trips', 'Places', 'Journal'].map((n) => <GlassNavbarLink key={n} href={`#${n}`} current={n === at} onClick={() => setAt(n)}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>
        <GlassNavbarActions><GlassNotificationBell variant="plain" size={size} items={news} onItemsChange={setNews} />{last && <GlassAvatar name="Nino Beridze" size="lg" />}</GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="h-[90rem] p-8"><h1 className="text-2xl">{at}</h1><GlassButton>Book</GlassButton></main>
    </>
  )
}
export const Bell = () => <Page />
export const Small = () => <Page size="sm" />
export const Large = () => <Page size="lg" />
export const Many = () => <Page many />
export const Before = () => <Page last />
const LONG = ['Reisen und Ausflüge', 'Unterkünfte am Meer', 'Geschichten', 'Über uns und die Führer', 'Hilfe']
function Wide({ variant, noEnd }: { variant?: 'bar'; noEnd?: boolean }) {
  return <GlassNavbar variant={variant}><GlassNavbarBrand href="#">Wayfare Reisen</GlassNavbarBrand><GlassNavbarLinks>{LONG.map((n) => <GlassNavbarLink key={n} href="#">{n}</GlassNavbarLink>)}</GlassNavbarLinks>{!noEnd && <GlassNavbarActions><GlassButton size="sm">Anmelden</GlassButton></GlassNavbarActions>}</GlassNavbar>
}
export const Fold = () => <Wide />
export const FoldBar = () => <Wide variant="bar" />
export const FoldNoEnd = () => <Wide noEnd />
