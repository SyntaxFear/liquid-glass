import { useState } from 'react'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import TicketStatus from '@/docs/demos/glass-ticket-status'
import TicketGlass from '@/docs/demos/glass-ticket-glass'
import SpotGlass from '@/docs/demos/glass-spotlight-card-glass'
import SpotBasic from '@/docs/demos/glass-spotlight-card-basic'
import HeadPlain from '@/docs/demos/glass-page-header-plain'
import HeadBasic from '@/docs/demos/glass-page-header-basic'
import BentoBasic from '@/docs/demos/glass-bento-grid-basic'
import BentoGlass from '@/docs/demos/glass-bento-grid-glass'
export { TicketStatus, TicketGlass, SpotGlass, SpotBasic, HeadPlain, HeadBasic, BentoBasic, BentoGlass }

const w = (typeof window === 'undefined' ? {} : window) as any
export const Tickets = () => {
  const [s, set] = useState<any>('valid')
  w.set = set
  return (
    <div className="grid gap-4">
      <GlassTicket className="w-[520px]" title="A" description="B" status={s} labels={{ used: 'Utilisé', code: 'Le code', number: 'Numéro' }} code="https://a.example/1" number="N-1"
        details={[{ label: 'Day', value: '14 Feb', wide: true }, { label: 'Name', value: 'Maria Papadopoulou', wide: false }, { label: 'Seat', value: 'C 12' }]} />
      <GlassTicket className="w-[300px]" title="C" code="https://a.example/1">{false}</GlassTicket>
      <GlassTicket className="w-[300px]" title="C" code="https://a.example/1" />
    </div>
  )
}
export const Bento = () => (
  <GlassBentoGrid variant={w.location?.search.includes('glass=1') ? 'glass' : 'plain'} columns={3}>
    <GlassBentoTile id="t1" title={<h3><a href="#one" onClick={() => (w.hit = 'one')} className="after:absolute after:inset-0">Tonight</a></h3>}><p className="text-4xl">24 guests</p></GlassBentoTile>
    <GlassBentoTile id="t2" title={<h3><a href="#two" onClick={() => (w.hit = 'two')} className="after:absolute after:inset-0">Rating</a></h3>} description="of all" />
    <GlassBentoTile id="t3" media={<img alt="" src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect width='600' height='400' fill='teal'/></svg>" />} title={<h3><a href="#three" onClick={() => (w.hit = 'three')} className="after:absolute after:inset-0">House</a></h3>} description="of all" />
  </GlassBentoGrid>
)
export const Spots = () => (
  <GlassSpotlightGroup reach={150} className="grid grid-cols-2 gap-3 w-[600px]">
    <GlassSpotlightCard id="s1" className="p-5 h-40">Everywhere</GlassSpotlightCard>
    <div><p>between</p><GlassSpotlightCard id="s2" reach={60} className="p-5 h-40">Locked</GlassSpotlightCard></div>
  </GlassSpotlightGroup>
)
const names = Array.from({ length: 40 }, (_, i) => 'Guide ' + i)
export const Head = () => (
  <div>
    <GlassNavbar brand="Site" links={[{ label: 'One', href: '#one' }]} />
    <main className="px-4">
      <GlassPageHeader level={2} surface="clear" className="top-20 pb-10" title="Svaneti" description="Six days on foot, from Mestia to Ushguli." back={<GlassPageHeaderBack asChild><button type="button" onClick={() => (w.back = 1)}>Trips to the hills</button></GlassPageHeaderBack>}
        actions={<><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg">More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Copy</GlassMenuItem></GlassMenuContent></GlassMenu><GlassSoftButton size="lg">Share</GlassSoftButton></>}>
        <GlassChipGroup aria-label="C"><GlassChip>A</GlassChip><GlassChip>B</GlassChip></GlassChipGroup>
      </GlassPageHeader>
      <GlassItemGroup aria-label="Guides">{names.map((n) => <GlassItem key={n} title={n} />)}</GlassItemGroup>
      <h2 id="jump">Jump</h2><div style={{ height: 1500 }} />
    </main>
  </div>
)
export const Parts = () => {
  const [t, setT] = useState('First'); w.setT = setT
  return <main className="px-4 pt-10">
    {['One', 'Two'].map((n, i) => <section key={n} id={n}><GlassPageHeader level={2} title={i ? n : t} actions={<GlassSoftButton size="lg">Do {n}</GlassSoftButton>} /><div style={{ height: 1400, background: '#ddd' }} /></section>)}
  </main>
}
export const BentoTall = () => (
  <GlassBentoGrid variant="glass" columns={3}>
    <GlassBentoTile id="t1" title={<h3><a href="#one" onClick={() => (w.hit = 'one')} className="after:absolute after:inset-0">Tonight</a></h3>}><p className="text-4xl">24 guests</p><button className="relative z-2" id="b" onClick={() => (w.hit = 'button')}>Book</button></GlassBentoTile>
    <GlassBentoTile title="plain"><button id="c" onClick={() => (w.hit = 'c')}>Book</button></GlassBentoTile>
  </GlassBentoGrid>
)
