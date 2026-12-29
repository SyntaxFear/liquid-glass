import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
const w = window as any
const say = (...x: unknown[]) => (w.said ??= []).push(x.join(' '))
export const Orders = () => {
  const [open, setOpen] = useState<number | null>(null)
  const [de, setDe] = useState(false)
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <GlassCard className="flex flex-col gap-3 p-5">
        {[1, 2].map((n) => <GlassButton key={n} onClick={() => setOpen(open === n ? null : n)}>{`Order ${n}`}</GlassButton>)}
        <GlassButton onClick={() => setDe(!de)}>Sprache</GlassButton>
      </GlassCard>
      {open && (
        <GlassReceipt key={open} title={`Laden ${open}`} description={'Hafenstraße 12\n20457 Hamburg'} currency={de ? 'EUR' : 'USD'} locale={de ? 'de' : 'en'}
          labels={de ? { subtotal: 'Zwischensumme', total: 'Gesamt', copy: 'Kopieren' } : undefined}
          details={[{ label: de ? 'Bestellnummer' : 'Order', value: '2026-0000-1111-2222-3333-4444', copy: true }, { label: 'Datum', value: '29.12.2026' }]}
          items={[{ id: 'a', title: 'Donaudampfschifffahrtskapitänsmütze', price: 1249.99, quantity: 3 }, { id: 'b', title: 'Käse', description: '0,350 kg', price: 19.9, quantity: 0.35 }, { id: 'c', title: 'Pfand', price: -0.25 }, { id: 'd', title: '?', price: null }]}
          adjustments={[{ label: 'Versand', amount: 0 }, { label: 'MwSt 19 %', amount: 598.7 }]} payments={[{ label: 'Karte', amount: 4355.38 }]} code="https://x.example/1">Danke</GlassReceipt>
      )}
    </div>
  )
}
export const Track = () => {
  const [run, setRun] = useState(false)
  const [laps, setLaps] = useState<number[]>([])
  return (
    <div className="flex flex-col items-start gap-6">
      <GlassStopwatch aria-label="One" onRunningChange={(r, ms) => say('run', r, Math.round(ms / 1000))} laps={laps} onLapsChange={(l) => { say("laps", l.map((x) => Math.round(x / 100)).join("+")); setLaps(l) }} onReset={() => say('reset')} />
      <GlassStopwatch aria-label="Two" locale="de" precision={0} defaultValue={3599000} defaultRunning />
    </div>
  )
}
export const Wallet = () => {
  const [used, setUsed] = useState<string[]>([])
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {['A1', 'A2', 'A3'].map((n, i) => (
        <GlassTicket key={n} title={i ? 'Kostenlose Stadtführung' : 'Rheingold'} description="Kleines Haus, Eingang Süd" number={`${n}-0000-1111-2222-33`} code={`https://t.example/${n}`} status={used.includes(n) ? 'used' : i === 2 ? 'expired' as any : 'valid'}
          details={[{ label: 'Datum', value: 'Donnerstag, 31. Dezember 2026' }, { label: 'Einlass', value: '19:30' }, { label: 'Platz', value: 'Reihe 12, 14' }]}>
          <GlassButton size="sm" onClick={() => setUsed((u) => [...u, n])}>Entwerten</GlassButton>
        </GlassTicket>
      ))}
    </div>
  )
}
