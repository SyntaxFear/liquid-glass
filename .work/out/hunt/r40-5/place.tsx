import type { ReactNode } from 'react'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const Box = ({ k, of, children }: { k: string; of?: string; children: ReactNode }) => <div data-k={k} data-of={of} className="relative mb-4 h-80 overflow-visible rounded-[28px] bg-[#0a84ff] p-5 text-white"><p>Mara Lind</p><p>Bergen</p>{children}</div>
const corner = 'absolute top-4 right-4'
const foot = 'absolute inset-x-4 bottom-4'
export const Corner = () => <div>
  <Box k="follow"><GlassFollowButton variant="soft" className={corner} /></Box>
  <Box k="soft"><GlassSoftButton className={corner}>Edit</GlassSoftButton></Box>
  <Box k="lang"><GlassLanguageSwitcher variant="plain" languages={['en', 'de']} className={corner} /></Box>
  <Box k="flip"><GlassFlipCard variant="bare" className={`${corner} w-40`} front={<p className="rounded-[28px] bg-[#ff9f0a] p-5">Front</p>} back={<p className="rounded-[28px] bg-[#ff9f0a] p-5">Back</p>} /></Box>
  <Box k="tilt"><GlassTiltCard variant="bare" className={`${corner} w-40 bg-[#ff9f0a] p-5`}>Boarding</GlassTiltCard></Box>
  <Box k="cloud"><GlassWordCloud height={120} className={`${corner} w-40`} data={[{ label: 'sea', value: 3 }]} /></Box>
  <Box k="treemap"><GlassTreemap height={120} className={`${corner} w-40`} data={[{ label: 'sea', value: 3 }]} /></Box>
  <Box k="gantt"><GlassGanttChart className={`${corner} w-40`} defaultTasks={[{ value: 'a', label: 'Walls', start: '2026-10-01', end: '2026-10-06' }]} /></Box>
</div>
export const Foot = () => <div>
  <Box k="ticket"><GlassTicket variant="glass" title="Harbour to Hill" details={[{ label: 'Gate', value: 'B4' }]} number="4711" className={foot} /></Box>
  <Box k="pricing"><GlassPricingTable plans={[{ value: 'a', title: 'Solo', price: 8 }]} onChoose={() => {}} className={foot} /></Box>
  <Box k="feed"><GlassActivityFeed items={[{ id: 'a', people: [{ name: 'Bo' }], action: 'left' }]} className={foot} /></Box>
  <Box k="org"><GlassOrgChart items={[{ value: 'a', label: 'Ada' }]} className={foot} /></Box>
  <Box k="masonry"><GlassMasonryGrid className={foot}><GlassPanel className="p-4">One</GlassPanel></GlassMasonryGrid></Box>
  <Box k="treemap"><GlassTreemap height={120} className={foot} data={[{ label: 'sea', value: 3 }]} /></Box>
</div>
