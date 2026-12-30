import { useState } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const GB = 1e9, w = (typeof window === 'undefined' ? {} : window) as any
const All = ({ glass }: { glass?: boolean }) => {
  const v = glass ? 'glass' : 'plain'
  const [full, setFull] = useState(false)
  w.full = setFull
  return <div className="flex flex-col gap-3">
    <GlassCoupon variant={v} offer="20% off" title="Your first order" code="HELLO20" expires="2099-01-31" onApply={() => {}} defaultApplied={full} />
    <GlassStorageMeter label="Phone" max={128 * GB} data={[{ label: 'Photos', value: 46.4 * GB }, { label: 'Apps', value: (full ? 60 : 22.6) * GB }, { label: 'Mail', value: 0.3 * GB }]} />
    <GlassTicket variant={v} title="Night of the Tides" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Seat', value: 'C 12' }]} code="https://h.example/t/48213" number="NT-48213" />
    <GlassSignInButtons variant={v} last="email" layout="row"><GlassSignInButton value="email">Email</GlassSignInButton><GlassSignInButton value="work">Work</GlassSignInButton></GlassSignInButtons>
  </div>
}
export const InDialog = () => <main style={{ padding: 20 }}><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>All</GlassDialogTitle><All /></GlassDialogContent></GlassDialog></main>
export const InTab = () => { const [on, set] = useState(false); return <main style={{ padding: 20, width: 460, background: 'linear-gradient(135deg,#f2c14e,#c2185b 45%,#0a84ff)' }}><button role="tab" onClick={() => set(!on)}>Two</button><div hidden={!on}><All glass /></div></main> }
export const InDetails = () => <main style={{ padding: 20, width: 460 }}><details><summary>More</summary><All glass /></details></main>
