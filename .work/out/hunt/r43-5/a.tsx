import { Component, createRef, useState, type ReactNode } from 'react'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
const W = window as any
export function Usage() {
  const [saved, set] = useState(40)
  return <div className="flex flex-col items-center gap-6 pt-40"><GlassConfetti active={saved >= 100}><GlassProgressCircle value={saved} label="For the bicycle" /></GlassConfetti><button onClick={() => set((n) => n + 60)}>save</button><button onClick={() => set(40)}>reset</button></div>
}
const seen = (k: string) => (...a: any[]) => { (W[k] ??= []).push(a) }
export function Conf() {
  const [o, set] = useState<any>({ active: false })
  W.set = set; W.toss = throwConfetti; W.ref ??= createRef()
  return <div className="flex flex-col pt-60"><GlassConfetti ref={W.ref} id="c" data-x="1" title="t" onClick={seen('click')} onEnd={seen('end')} {...o}>{o.text ? 'Only words' : <><b>One</b><i>Two</i></>}</GlassConfetti>
  <GlassConfetti active={false} className="mx-auto w-40 justify-center" id="w"><GlassButton>Go</GlassButton></GlassConfetti></div>
}
const periods = [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]
const plans: any = [
  { value: 'solo', title: 'Solo', price: 0, unit: 'for good', features: ['1 seat'] },
  { value: 'team', title: 'Team', price: { month: 15, year: 12 }, originalPrice: { month: 20, year: null }, highlighted: true, badge: 'Most taken', description: 'For a few', featuresTitle: 'Everything in Solo, and', features: ['10 seats', { label: 'Shared pages', included: false }] },
  { value: 'big', title: <em>Studio</em>, price: null, priceLabel: "Let's talk", href: { month: '#m', year: '#y' }, actionLabel: 'Write us' },
  { value: 'off', title: 'Old', price: { month: 9.5 }, disabled: true },
]
export function P() {
  const [o, set] = useState<any>({}); W.set = set
  return <GlassPricingTable id="p" data-x="1" plans={plans} periods={periods} onChoose={seen('choose')} onPeriodChange={seen('period')} {...o} />
}
export function PTwo() {
  return <div className="flex flex-col gap-10"><GlassPricingTable periods={periods} plans={plans.slice(0, 2)} onChoose={() => new Promise((r) => setTimeout(r, 500))} />
  <GlassPricingTable variant="glass" className="rounded-3xl bg-[url(/photos/lake.jpg)] bg-cover p-6 bg-sky-700" defaultPeriod="year" periods={periods} plans={plans} currentPlan="team" currentPeriod="month" onChoose={seen('choose')} currency="EUR" locale="de" format={{ minimumFractionDigits: 2 }} compare={[{ label: 'Basics' }, { label: 'Seats', values: { solo: 1, team: 10, big: 'No limit', off: 0 } }, { label: 'Help', values: { solo: false, team: true, big: <b>Day and night</b> } }]} /></div>
}
