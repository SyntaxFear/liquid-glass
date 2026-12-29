import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const w = window as any
const say = (...x: unknown[]) => (w.said ??= []).push(x.join(' '))
export const Team = () => {
  const [cities, set] = useState([{ timeZone: 'Asia/Tbilisi', name: 'Nino' }, { timeZone: 'Asia/Tokyo', name: 'Kenji' }, { timeZone: 'America/St_Johns' }, { timeZone: 'Pacific/Kiritimati' }, { timeZone: 'Asia/Tbilisi', name: 'Giorgi' }])
  const [h, setH] = useState(0)
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <GlassToaster />
      <GlassWorldClock aria-label="Team" cities={cities} onRemove={async (c) => { say('rm', c.name ?? c.timeZone); const was = cities; await wait(); set((all) => all.filter((x) => x !== c)); toast('Weg', { action: { label: 'Undo', onClick: () => set(was) } } as any) }} />
      <div className="flex flex-col gap-3">
        <GlassWorldClock locale="de" seconds sameLabel="gleiche Zeit" cities={cities.slice(0, 3)} home="Europe/Berlin" size="lg" />
        <GlassWorldClock variant="bare" at={Date.UTC(2026, 11, 31, 20) + h * 3600000} home="Europe/Berlin" cities={cities} size="sm" />
        <GlassButton onClick={() => setH(h + 1)}>+1h</GlassButton>
        <GlassButton onClick={() => set((c) => [...c, { timeZone: 'Europe/Paris' }])}>Add</GlassButton>
        <GlassButton onClick={() => set((c) => [...c].reverse())}>Reverse</GlassButton>
      </div>
    </div>
  )
}
const periods = [{ value: 'm', label: 'Monatlich', unit: 'im Monat' }, { value: 'y', label: 'Jährlich −20 %', unit: 'im Monat, jährlich bezahlt' }]
export const Upgrade = () => {
  const [plan, setPlan] = useState('free')
  const [per, setPer] = useState('m')
  const table = (
    <GlassPricingTable periods={periods} currentPlan={plan} currentPeriod={per} currency="EUR" locale="de"
      labels={{ choose: 'Auswählen', current: 'Ihr Tarif', pending: 'Moment', success: 'Gewählt', error: 'Fehlgeschlagen', compare: 'Vergleich' }}
      onChoose={async (v, p) => { say('choose', v, p); await wait(400); if (v === 'biz') throw new Error('card declined'); setPlan(v); setPer(p!); toast(`Tarif ${v}`) }}
      plans={[{ value: 'free', title: 'Kostenlos', price: 0, features: ['1 Projekt'] }, { value: 'pro', title: 'Professionell', highlighted: true, badge: 'Beliebt', description: 'Für Selbstständige und kleine Teams mit vielen Projekten', price: { m: 12.5, y: 10 }, originalPrice: { y: 12.5 }, features: ['Unbegrenzt viele Projekte', 'E-Mail-Unterstützung', { label: 'SSO', included: false }] }, { value: 'biz', title: 'Geschäftskunden', price: { m: 1249, y: 999.2 }, features: ['Alles aus Professionell'], featuresTitle: 'Dazu' }, { value: 'ent', title: 'Enterprise', price: null, priceLabel: 'Auf Anfrage', href: '#mail', actionLabel: 'Schreiben Sie uns' }]}
      compare={[{ label: 'Projekte', values: { free: 1, pro: 'unbegrenzt', biz: 'unbegrenzt', ent: 'unbegrenzt' } }, { label: 'SSO', values: { biz: true, ent: true } }]} />
  )
  return <div><GlassToaster />{table}<p data-plan="">{plan} {per}</p><GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent className="max-w-3xl"><GlassDialogTitle>Tarif</GlassDialogTitle>{table}</GlassDialogContent></GlassDialog></div>
}
