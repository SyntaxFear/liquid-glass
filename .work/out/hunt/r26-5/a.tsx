import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const de = { Shop: ['Neuheiten', 'Geschenkgutscheine', 'Größentabelle'], Service: ['Zahlungsmethoden', 'Versandkosten', 'Kontaktformular'], Rechtliches: ['Impressum', 'Datenschutzerklärung', 'Nutzungsbedingungen', 'Widerrufsbelehrung'], Unternehmen: ['Über uns', 'Stellenangebote', 'Nachhaltigkeit'] }
const en = { Product: ['Features', 'Integrations', 'Changelog'], Resources: ['Documentation', 'Community', 'Accessibility'], Company: ['About', 'Careers', 'Press'], Legal: ['Privacy policy', 'Terms of service', 'Cookie settings'] }
const Foot = ({ of, n, brand = 'Halden & Rook' }: { of: Record<string, string[]>; n: number; brand?: string }) => (
  <GlassFooter className="mt-auto">
    <GlassFooterBrand href="#home" description="Wool from the island, since 1921.">{brand}</GlassFooterBrand>
    <GlassFooterLinks>
      {Object.entries(of).slice(0, n).map(([title, links]) => (
        <GlassFooterGroup key={title} title={title}>{links.map((l) => <GlassFooterLink key={l} href={'#' + l}>{l}</GlassFooterLink>)}</GlassFooterGroup>
      ))}
    </GlassFooterLinks>
    <GlassFooterEnd>© 2026 {brand}<GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterActions><GlassButton size="sm">Newsletter</GlassButton></GlassFooterActions></GlassFooterEnd>
  </GlassFooter>
)
const page = (of: Record<string, string[]>, n: number) => () => (
  <div className="-m-4 flex min-h-dvh flex-col"><main className="p-6">A short page.</main><Foot of={of} n={n} /></div>
)
export const De3 = page({ Shop: de.Shop, Service: de.Service, Rechtliches: de.Rechtliches }, 3)
export const De4 = page(de, 4)
export const En4 = page(en, 4)
const cloth = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><rect width="1200" height="900" fill="#7b4a3a"/>${Array.from({ length: 30 }, (_, i) => `<path d="M0 ${i * 30}h1200" stroke="${i % 3 ? '#a3654f' : '#e8d3b5'}" stroke-width="7"/><path d="M${i * 40} 0v900" stroke="#54301f" stroke-width="4"/>`).join('')}<text x="700" y="520" font-size="26" fill="#fff">Woven 1921</text></svg>`)}`
export const Shop = () => {
  const [stock, set] = useState(72)
  const [n, more] = useState(0)
  return (
    <div className="-m-4 flex min-h-dvh flex-col">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6">
        <h1 className="text-2xl font-semibold">Island throw</h1>
        <div className="grid gap-6 md:grid-cols-2">
          <GlassMagnifier className="aspect-[4/3]" zoom={3}><img src={cloth} alt="The weave of the throw" className="size-full object-cover" /></GlassMagnifier>
          <div className="flex flex-col gap-4">
            <p>Hold the picture to see the weave.</p>
            <GlassPanel className="flex flex-wrap justify-around gap-4 p-5">
              <GlassGauge label="Warmth" value={stock} format={{ style: 'percent' }} zones={[{ from: 0, label: 'Light', tone: 'blue' }, { from: 60, label: 'Very warm', tone: 'orange' }]} />
              <GlassGauge label="Weight" value={1.45} max={3} format={{ style: 'unit', unit: 'kilogram' }} showRange />
              <GlassGauge label="In stock" value={null} />
            </GlassPanel>
            <GlassButton onClick={() => { set(stock === 72 ? 20 : 72); more(n + 1) }}>Thinner yarn</GlassButton><output>{n}</output>
          </div>
        </div>
        {Array.from({ length: 5 }, (_, i) => <p key={i}>Woven on a loom of 1921 by four people. {i}</p>)}
      </main>
      <Foot of={en} n={4} />
    </div>
  )
}
export const Lens = () => {
  const [other, set] = useState(false)
  return (
    <GlassCard className="flex max-w-lg flex-col gap-3 p-4">
      <GlassMagnifier className="aspect-[4/3] w-full" rest={{ x: 50, y: 50 }} size="lg"><img src={other ? cloth.replace('7b4a3a', '1040a0') : cloth} alt="x" /></GlassMagnifier>
      <div className="flex gap-2"><GlassButton onClick={() => set(!other)}>Other colour</GlassButton></div>
    </GlassCard>
  )
}
export const Dash = () => {
  const [v, set] = useState(0)
  useEffect(() => { const t = setInterval(() => set((x) => x + 7), 400); return () => clearInterval(t) }, [])
  return <div className="flex flex-wrap gap-5">{[['EUR', { style: 'currency', currency: 'EUR' }, 1250 + v, 5000], ['Druck', { style: 'unit', unit: 'liter' }, 2.4, 10], ['km', { style: 'unit', unit: 'kilometer-per-hour' }, 88 + v % 50, 220], ['neg', undefined, -12.5, 50], ['many', undefined, 1234567, 5e6]].map(([l, f, x, m]: any) => (['sm', 'md', 'lg'] as const).map((s) => <GlassGauge key={l + s} size={s} label={l} value={x} min={-20} max={m} format={f} showRange target={m / 2} />))}<GlassNavbarNo /></div>
}
const GlassNavbarNo = () => null
void GlassNavbar
