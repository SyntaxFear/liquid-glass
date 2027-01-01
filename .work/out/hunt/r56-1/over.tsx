import { useState } from 'react'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export function Over() { const [s, setS] = useState<any>('valid')
  return <div className="min-h-screen bg-[repeating-linear-gradient(45deg,#1d6fa3_0_40px,#f2b263_40px_80px,#7a2f4f_80px_120px)] p-4"><div className="mx-auto grid max-w-2xl gap-6"><GlassTicket variant="glass" title="Tue 17:40" description="Mill clinic, door B" details={[{ label: 'For', value: 'Nino' }, { label: 'Bring', value: 'Passport' }]} code="https://reddrop.example/200" number="B-200" status={s}><GlassSoftButton onClick={() => setS(s === 'valid' ? 'used' : 'valid')}>Turn</GlassSoftButton></GlassTicket><GlassSpotlightGroup className="grid grid-cols-2 gap-3">{['Mon', 'Tue'].map((w) => <GlassSpotlightCard key={w} variant="glass" className="grid gap-2 p-4"><b>{w}</b><GlassSoftButton>Take {w}</GlassSoftButton></GlassSpotlightCard>)}</GlassSpotlightGroup></div></div> }
