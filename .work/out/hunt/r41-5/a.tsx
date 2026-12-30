import { useState } from 'react'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
const names = ['Create your workspace', 'Invite the team', 'Connect your calendar', 'Import contacts from the old system', 'Send the first invoice', 'Choose a plan']
export const Steps = ({ n = 5, variant = 'plain', place = '' }: any) => {
  const [done, setDone] = useState<string[]>(['0']); const [shown, setShown] = useState(true)
  ;(window as any).done = done
  const steps = Array.from({ length: n }, (_, i) => ({ value: String(i), label: names[i] ?? `Step number ${i + 1}`, description: 'It takes about two minutes, and you can change it later.', action: <><GlassSoftButton onClick={() => setDone((d) => [...d, String(i)])}>Do it</GlassSoftButton><GlassSoftButton variant="bare" asChild><a href="#help">Read more</a></GlassSoftButton></> }))
  return shown ? <GlassOnboardingChecklist variant={variant} className={place} title="Get started" doneTitle="All set" value={done} onValueChange={setDone} steps={steps} onDismiss={() => setShown(false)} /> : <button id="back" onClick={() => setShown(true)}>back</button>
}
export const Page = () => <div className="min-h-screen bg-white p-6 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"><h1 className="mb-6 text-3xl font-semibold">Welcome, Ana</h1><div className="grid gap-6 lg:grid-cols-[1fr_22rem]"><GlassBentoGrid>
  <GlassBentoTile across={2} down={2} title={<h3>Harbour view</h3>} description="Booked until Sunday" media={<img alt="" src={'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#0a84ff"/><circle cx="560" cy="180" r="90" fill="#ffd60a"/><rect y="420" width="800" height="180" fill="#0b3d2e"/></svg>')} />} />
  <GlassBentoTile title={<h3>Guests</h3>}><p className="text-4xl font-semibold">212</p></GlassBentoTile>
  <GlassBentoTile title={<h3>Rooms</h3>}><GlassProgressCircle aria-label="Rooms" value={75} tube={false} /></GlassBentoTile>
  <GlassBentoTile across={2} title={<h3>Bookings</h3>} description="Last twelve weeks"><GlassSparkline aria-label="B" area data={[3, 5, 4, 6, 9, 7, 12]} className="h-12 w-full" /></GlassBentoTile>
  <GlassBentoTile across={4} title={<h3>Tell a friend</h3>} description="Both of you get a night"><GlassButton size="sm">Invite</GlassButton></GlassBentoTile>
</GlassBentoGrid><Steps /></div></div>
export const Many = () => <Steps n={30} />
export const Corner = () => <div className="min-h-screen bg-white dark:bg-black"><img alt="" className="h-screen w-full object-cover" src={'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#ff9f0a"/><circle cx="560" cy="380" r="190" fill="#0a84ff"/><rect y="420" width="400" height="180" fill="#0b3d2e"/></svg>')} /><Steps variant="glass" place="fixed right-4 bottom-4" /></div>
export const Phone = () => <Steps place="mx-4" />
export const PhoneTall = () => <main className="p-4"><Steps place="mx-4 md:mx-0" /></main>
// Bento: tiles that come and go
export const Board = () => { const [n, set] = useState(6); const [cols, setCols] = useState<any>(4); (window as any).setN = set; (window as any).setCols = setCols
  return <div className="p-4"><GlassBentoGrid columns={cols}>{Array.from({ length: n }, (_, i) => <GlassBentoTile key={i} across={([1, 2, 1, 1, 3, 1] as const)[i % 6]} down={([2, 1, 1, 1, 1, 2] as const)[i % 6]} title={`Tile ${i}`} description="Some words about it" className={i === 3 ? 'max-md:hidden' : ''} />)}</GlassBentoGrid></div> }
export const Link = () => <div className="p-4"><GlassBentoGrid columns={3}><GlassBentoTile across={2} title={<h3><a className="after:absolute after:inset-0" href="#one">One</a></h3>} description="All a link"><button className="relative z-2" onClick={() => ((window as any).hit = ((window as any).hit ?? 0) + 1)}>Inner</button></GlassBentoTile><GlassBentoTile title="Two" /></GlassBentoGrid></div>
