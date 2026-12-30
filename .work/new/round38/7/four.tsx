import { useEffect, useState, type ReactNode } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassResultPage } from '@/components/liquid-glass/glass-result-page'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = window as any
const icon = <Glyph name="check" />
const G = 'linear-gradient(90deg, #ff2d55 10%, #6155f5 90%)'
function Way({ children, first }: { children: ReactNode; first: any }) {
  const [s, set] = useState<any>(() => w.S ?? first)
  useEffect(() => { w.S = s; w.put = (x: any) => set((was: any) => (w.S = { ...was, ...x })) }, [s])
  const inner = <div className="grid grid-cols-2 items-start gap-5 rounded-3xl p-5 text-neutral-900 dark:text-white" style={{ background: 'light-dark(#e8f0ff, #101a2c)', animation: s.fade ? 'come 900ms ease-out both' : undefined }}>{children}</div>
  return <><style>{'@keyframes come { from { opacity: 0; transform: translateX(160px) scale(.96) } }'}</style>
    {s.dialog ? <GlassDialog open><GlassDialogContent className="w-[820px] max-w-full"><GlassDialogTitle>In it</GlassDialogTitle>{inner}</GlassDialogContent></GlassDialog> : <div style={{ display: s.hidden ? 'none' : undefined, zoom: s.zoom, width: s.pageWidth }}>{inner}</div>}</>
}
export const Shut = () => <Way first={{}}>
  <GlassThemeSwitcher value="dark" showLabel /><GlassThemeSwitcher compact value="dark" /><GlassFollowButton defaultPressed /><GlassFollowButton />
  <GlassGradientPicker aria-label="g" defaultValue={G} className="w-full" /><GlassMonthPicker aria-label="m" defaultValue="2026-10" today="2026-10-16" className="w-full" />
  <GlassMaskedInput aria-label="p" mask="(###) ###-####" defaultValue="99555" className="w-full" /><GlassAppSwitcher apps={[]} />
  <GlassDynamicIsland activities={[{ id: 'a', label: 'a', leading: icon, trailing: '8 min', content: 'x' }, { id: 'b', label: 'b', leading: icon, trailing: 'x', content: 'x' }]} /><GlassRadialMenu label="Add" items={[{ label: 'One', icon, onSelect() {} }]} />
  <GlassWeatherCard variant="glass" place="Bergen" temperature={6} condition="rain" className="w-64" /><GlassHeatmap aria-label="h" rows={['a', 'b', 'c']} columns={['1', '2', '3', '4', '5']} data={[[1, 5, 9, 3, 2], [4, 9, 2, 7, 7], [9, 1, 4, 5, 6]]} defaultActive={{ row: 1, column: 1 }} /></Way>
export const Big = () => <Way first={{}}><GlassResultPage size="md" title="Booked" kind="done">Fine</GlassResultPage><GlassCommentThread comments={[{ id: 'a', author: 'Ana B', body: 'Hello there', likes: 2, liked: true }]} onSend={() => {}} onLike={() => {}} /></Way>
export const Radials = () => <Way first={{}}><div className="h-72 pt-28 text-center"><GlassRadialMenu defaultOpen label="Add" items={['a', 'b', 'c', 'd', 'e'].map((label) => ({ label, icon, onSelect() {} }))} /></div><div /></Way>
export const Isle = () => <Way first={{}}><div className="h-72"><GlassDynamicIsland defaultExpanded="a" activities={[{ id: 'a', label: 'a', leading: icon, trailing: '8 min', content: 'Its whole story' }, { id: 'b', label: 'b', leading: icon, trailing: 'x', content: 'x' }]} /></div><div /></Way>
export const Appy = () => <Way first={{}}><div className="h-72"><GlassAppSwitcher defaultOpen defaultValue="b" apps={['a', 'b', 'c', 'd'].map((label) => ({ value: label, label, icon, color: '#168529' }))} /></div><div /></Way>
export const Grad = () => <Way first={{}}><div className="h-[480px]"><GlassGradientPicker aria-label="g" defaultValue={G} defaultOpen /></div><div /></Way>
export const Mon = () => <Way first={{}}><div className="h-96"><GlassMonthPicker aria-label="m" defaultValue="2026-10" today="2026-10-16" defaultOpen /></div><div /></Way>
