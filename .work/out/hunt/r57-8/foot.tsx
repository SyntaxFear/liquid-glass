'use client'
import { useState } from 'react'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
const G = ['Products', 'Company', 'Resources', 'Legal', 'Support', 'Developers']
const F = ({ n, brand = true, glass }: any) => <GlassFooter data-f={`${n}${brand ? 'b' : ''}`}>{brand && <GlassFooterBrand href="#" description="Slow travel with people who live there, since 2014. Write to us whenever you like.">Wayfare</GlassFooterBrand>}<GlassFooterLinks>{G.slice(0, n).map((g) => <GlassFooterGroup key={g} title={g}>{['Before you go', 'Changes', 'Internationalisation'].map((l) => <GlassFooterLink key={l} href="#">{l}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks><GlassFooterEnd>© 2026</GlassFooterEnd></GlassFooter>
export function Foot() { return <main className="grid grid-cols-[minmax(0,1fr)] gap-6">{[1, 2, 3, 4, 6].map((n) => <F key={n} n={n} />)}<F n={4} brand={false} /></main> }
const cats = [{ id: 'need', label: 'Needed', required: true }, { id: 'stats', label: 'Statistics' }, { id: 'ads', label: 'Adverts' }]
export function Cookie() { const { choice, ask, forget } = useCookieConsent(); const [n, set] = useState(0); const [m, setM] = useState(0)
  return <main className="p-4"><button onClick={ask}>settings</button><button onClick={forget}>forget</button><output>{JSON.stringify(choice)}</output><button onClick={() => set(1)}>route</button>
    <GlassCookieConsent key={n} categories={cats} />
    <GlassBookingSlots aria-label="Early" min={['2027-03-10', '2026-01-05', '2027-01-01'][m]} max={['2027-05-10', '2027-05-01', '2027-02-01'][m]} slots={[]} today="2027-01-01" onMonthChange={() => {}} /><button onClick={() => setM(m + 1)}>min</button></main> }
