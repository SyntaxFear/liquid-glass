import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, LibraryIcon, MusicNote03Icon, PencilEdit02Icon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassTabs } from '@/components/liquid-glass'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const P = 'Gece treni saat dokuzda Tiflis’ten kalkar ve kahvaltıdan önce deniz kenarındadır. Alt yatağı alın: sabah pencere sizindir.'
const items = [{ value: 'a', label: 'Müzik', icon: <HugeiconsIcon icon={MusicNote03Icon} /> }, { value: 'b', label: 'Kitaplık', icon: <HugeiconsIcon icon={LibraryIcon} /> }, { value: 'c', label: 'Kaydedilenler', icon: <HugeiconsIcon icon={FavouriteIcon} /> }, { value: 'd', label: 'Profil', icon: <HugeiconsIcon icon={UserIcon} /> }] as const
export default function Mob() {
  const [step, setStep] = useState('Teslimat seçenekleri'), [tab, setTab] = useState('1'), [at, setAt] = useState('Keşfet')
  return (
    <div className="min-h-dvh bg-white pb-32 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassNavbar variant="bar" hideOnScroll><GlassNavbarBrand href="#x">Yavaş Hat</GlassNavbarBrand><GlassNavbarLinks aria-label="Ana">{['Keşfet', 'Yolculuklar', 'Günlük'].map((n) => <GlassNavbarLink key={n} href="#x" current={at === n} onClick={(e) => (e.preventDefault(), setAt(n))}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction>Abone ol</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main className="mx-auto flex max-w-xl flex-col gap-6 px-5 pt-6">
        <h1 className="text-3xl font-semibold">{at}</h1>
        <GlassTabs aria-label="Zaman" className="self-start" value={tab} onValueChange={setTab} options={[{ value: '1', label: 'Gündüz' }, { value: '2', label: 'Akşam' }, { value: '3', label: 'Hafta sonu' }]} />
        <GlassStepper aria-label="Ödeme" value={step} onValueChange={setStep} steps={['Adres', 'Teslimat seçenekleri', 'Ödeme', 'Gözden geçirme'].map((v) => ({ value: v, label: v }))}><div className="mt-6 flex justify-center gap-3"><GlassStepperPrevious>Geri</GlassStepperPrevious><GlassStepperNext>Devam et</GlassStepperNext></div></GlassStepper>
        <GlassPanel className="p-1.5"><GlassCollapsible><GlassCollapsibleTrigger>Fiyata neler dahil ve neler dahil değil, hepsi</GlassCollapsibleTrigger><GlassCollapsibleContent>{P} {P}</GlassCollapsibleContent></GlassCollapsible></GlassPanel>
        {Array.from({ length: 14 }, (_, i) => <p key={i}>{P}</p>)}
      </main>
      <GlassFloatingActionButton extended label="Yaz" icon={<HugeiconsIcon icon={PencilEdit02Icon} />} className="bottom-24!" />
      <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center"><GlassTabBar items={items} aria-label="Bölümler">{items.map((i) => <GlassTabBarPanel key={i.value} value={i.value} />)}</GlassTabBar></div>
    </div>
  )
}
