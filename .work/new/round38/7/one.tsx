import { useEffect, useState, type ReactNode } from 'react'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const w = window as any
export function Stage({ first, children }: { first: any; children: (s: any) => ReactNode }) {
  const [s, set] = useState<any>(() => w.S ?? first)
  useEffect(() => { w.S = s; w.put = (x: any) => set((was: any) => (w.S = { ...was, ...x })) }, [s])
  return <div style={{ width: s.pageWidth, display: s.hidden ? 'none' : undefined, background: s.ground, paddingTop: s.above }} className="relative isolate rounded-3xl p-6 text-neutral-900 dark:text-white">
    {s.picture && <div aria-hidden className="absolute inset-0 -z-10 rounded-3xl bg-[linear-gradient(90deg,#ff2d55,#6155f5,#00c3d0)]" />}
    {children(s)}
  </div>
}
export const Result = () => <Stage first={{ kind: 'pending', size: 'lg', title: 'Waiting for your bank', text: 'A few seconds.', two: false }}>{(s) => <GlassResultPage kind={s.kind} size={s.size} level={s.level} title={s.title} icon={s.icon ? <b>i</b> : undefined}
  details={s.none ? undefined : <GlassDescriptionList><GlassDescriptionItem label="Booking" copy>SV-2041</GlassDescriptionItem><GlassDescriptionItem label="Paid">{s.kind === 'done' ? '€ 412.00' : null}</GlassDescriptionItem></GlassDescriptionList>}
  actions={s.none ? undefined : <><GlassResultPageAction>To my trips</GlassResultPageAction>{s.two && <GlassResultPageAction variant="quiet">Once more</GlassResultPageAction>}</>}>{s.text}</GlassResultPage>}</Stage>
export const Themes = () => <Stage first={{ value: 'light', size: 'md' }}>{(s) => <div className="flex flex-col items-start gap-6">
  <GlassThemeSwitcher value={s.value} onValueChange={(value) => w.put({ value })} size={s.size} options={s.options} showLabel={s.words} labels={s.labels} disabled={s.disabled} />
  <GlassThemeSwitcher value={s.value} size={s.size} options={s.options} showLabel={!s.words} labels={s.labels} disabled={s.disabled} variant="plain" />
  <div className="flex gap-4"><GlassThemeSwitcher compact value={s.value} size={s.size} disabled={s.disabled} /><GlassThemeSwitcher compact variant="plain" value={s.value} size={s.size} disabled={s.disabled} /></div></div>}</Stage>
export const Own = () => <div className="flex flex-col items-start gap-5 rounded-3xl bg-white p-6 text-neutral-900 dark:bg-neutral-900 dark:text-white"><GlassThemeSwitcher showLabel /><GlassThemeSwitcher compact /><GlassFollowButton pressed /><GlassTabs aria-label="x" defaultValue="a" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><GlassWeatherCard variant="glass" place="Bergen" temperature={6} condition="rain" /><GlassButton>Beside</GlassButton></div>
export const Follow = () => <Stage first={{ on: false, size: 'md', tone: 'blue' }}>{(s) => <div className="flex flex-col items-start gap-5">{(['glass', 'soft'] as const).map((v) => <div key={v} className="flex items-center gap-4">
  <GlassFollowButton variant={v} pressed={s.on} size={s.size} tone={s.tone} disabled={s.disabled} label={s.label} pressedLabel={s.pressedLabel} undoLabel={s.undoLabel} icon={s.noicon ? null : undefined} surface={s.surface} material={undefined as never} />
  <GlassFollowButton variant={v} iconOnly pressed={s.on} size={s.size} tone={s.tone} disabled={s.disabled} surface={s.surface} />
  <GlassFollowButton variant={v} pressed={!s.on} size={s.size} tone={s.tone} disabled={s.disabled} surface={s.surface} className="w-48" /><span>after</span></div>)}</div>}</Stage>
const H = (n: number, k = 0) => Array.from({ length: n }, (_, i) => ({ time: `2026-10-16T${String((9 + i + k) % 24).padStart(2, '0')}:00`, temperature: i === 2 ? null : 10 + ((i * 3 + k) % 7), condition: (['rain', 'clear', 'cloudy', 'snow'] as const)[(i + k) % 4], rain: i % 2 ? 0.4 : undefined }))
const D = (n: number, k = 0) => Array.from({ length: n }, (_, i) => ({ date: `2026-10-${17 + i}`, condition: (['rain', 'clear', 'cloudy'] as const)[(i + k) % 3], high: 14 + k * 3 + i, low: 4 - k * 9 + i, rain: i % 2 ? 0.6 : undefined }))
export const Weather = () => <Stage first={{ t: 6, h: 8, d: 3, k: 0, c: 'rain', place: 'Bergen' }}>{(s) => <div className="flex items-start gap-6">{(['glass', 'plain'] as const).map((v) => <GlassWeatherCard key={v} variant={s.swap ? (v === 'glass' ? 'plain' : 'glass') : v} place={s.place} temperature={s.t} condition={s.c} night={s.night} high={s.t === null ? null : s.t + 4} low={s.t === null ? null : s.t - 5} hours={s.h ? H(s.h, s.k) : undefined} days={s.d ? D(s.d, s.k) : undefined} note={s.note} unit={s.unit} hour12={s.hour12} locale={s.locale} className="w-72" />)}</div>}</Stage>
export const Panelled = () => <GlassPanel className="p-4"><Follow /></GlassPanel>
