import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassFooter, GlassFooterEnd } from '@/components/liquid-glass/glass-footer'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
export const all: any = {
  header: ['fill', (p: any) => <GlassPageHeader title="Svaneti" back={<GlassPageHeaderBack>Trips</GlassPageHeaderBack>} sticky={false} {...p} />],
  clock: ['box', (p: any) => <GlassAnalogClock {...p} />],
  picker: ['line', (p: any) => <GlassGradientPicker {...p} />],
  panel: ['box', (p: any) => <GlassGradientPanel {...p} />],
  theme: ['line', (p: any) => <GlassThemeSwitcher {...p} ref={(e: any) => e?.setAttribute('data-c', '')} />],
  themec: ['line', (p: any) => <GlassThemeSwitcher compact {...p} ref={(e: any) => e?.setAttribute('data-c', '')} />],
  treemap: ['fill', (p: any) => <GlassTreemap data={[{ label: 'a', value: 3 }, { label: 'b', value: 2 }]} {...p} />],
  check: ['box', (p: any) => <GlassOnboardingChecklist title="Start" steps={[{ value: 'a', label: 'A' }]} {...p} />],
  pad: ['box', (p: any) => <GlassXYPad {...p} />],
  casc: ['box', (p: any) => <GlassCascader options={[]} {...p} />],
  gantt: ['fill', (p: any) => <GlassGanttChart tasks={[{ value: 'a', label: 'A', start: '2026-10-10' }]} {...p} />],
  footer: ['fill', (p: any) => <GlassFooter {...p}><GlassFooterEnd>c</GlassFooterEnd></GlassFooter>],
  feed: ['fill', (p: any) => <GlassActivityFeed items={[]} {...p} />],
  cart: ['fill', (p: any) => <GlassShoppingCart items={[]} {...p} />],
}
