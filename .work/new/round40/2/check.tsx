import { useState } from 'react'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassNotificationCenter, GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassItem } from '@/components/liquid-glass/glass-item'
const news = Array.from({ length: 5 }, (_, i) => ({ id: String(i), title: 'Build finished ' + i, description: 'The main branch is live', time: Date.now() - i * 9e5, group: i < 4 ? 'Deploys' : 'Mail', read: i > 2 }))
const cities = [{ timeZone: 'Europe/London' }, { timeZone: 'Asia/Tokyo' }, { timeZone: 'America/New_York' }]
const tabs = ['Overview', 'Deployments and their logs', 'Settings', 'Team', 'Usage'].map((label, i) => ({ value: String(i), label }))
const flows = [{ from: 'Search', to: 'Shop', value: 40 }, { from: 'Ads', to: 'Shop', value: 25 }, { from: 'Shop', to: 'Bought', value: 30 }, { from: 'Shop', to: 'Left', value: 35 }]
const names = Array.from({ length: 200 }, (_, i) => 'Person ' + i)
export const all: Record<string, (c: string) => any> = {
  'page-header': (c) => <GlassPageHeader className={c} title="Svaneti" description="Six days on foot." back={<GlassPageHeaderBack href="#t">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Book</GlassSoftButton>} />,
  'page-header-bare': (c) => <GlassPageHeader sticky={false} className={c} title="Svaneti" actions={<GlassSoftButton size="lg">Book</GlassSoftButton>} />,
  back: (c) => <GlassPageHeader title="Svaneti" back={<GlassPageHeaderBack className={c} href="#t">Trips</GlassPageHeaderBack>} />,
  sankey: (c) => <GlassSankeyChart className={c} aria-label="Visits" data={flows} />,
  coupon: (c) => <GlassCoupon className={c} offer="20% off" title="Your first order" description="On everything" code="HELLO20" expires="2027-01-31" onApply={() => true} />,
  'coupon-glass': (c) => <GlassCoupon variant="glass" className={c} offer="20% off" title="Your first order" description="On everything" code="HELLO20" onApply={() => true} />,
  address: (c) => <GlassAddressInput className={c} legend="Shipping" name="a" defaultValue={{ country: 'US' }} />,
  workspace: (c) => <GlassWorkspaceSwitcher className={c} workspaces={[{ value: 'acme', name: 'Acme', detail: '12 members' }, { value: 'home', name: 'Home' }]} />,
  'workspace-plain': (c) => <GlassWorkspaceSwitcher variant="plain" className={c} workspaces={[{ value: 'acme', name: 'Acme', detail: '12 members' }, { value: 'home', name: 'Home' }]} />,
  duration: (c) => <GlassDurationPicker className={c} aria-label="Time" defaultValue={5400} />,
  news: (c) => <GlassNotificationCenter className={c} defaultItems={news} />,
  'news-glass': (c) => <GlassNotificationCenter variant="glass" className={c} defaultItems={news} />,
  bell: (c) => <GlassNotificationBell className={c} defaultItems={news} />,
  'bell-plain': (c) => <GlassNotificationBell variant="plain" className={c} defaultItems={news} />,
  calculator: (c) => <GlassCalculator className={c} />,
  xy: (c) => <GlassXYPad className={c} aria-label="Pan" />,
  list: (c) => <GlassVirtualList className={c} aria-label="People" items={names}>{(n) => <GlassItem title={n} />}</GlassVirtualList>,
  'list-bare': (c) => <GlassVirtualList variant="bare" className={c} aria-label="People" items={names}>{(n) => <GlassItem title={n} />}</GlassVirtualList>,
  clock: (c) => <GlassWorldClock className={c} cities={cities} aria-label="Cities" />,
  'clock-bare': (c) => <GlassWorldClock variant="bare" className={c} cities={cities} aria-label="Cities" />,
  tabs: (c) => <GlassBrowserTabs className={c} aria-label="Pages" defaultItems={tabs} onAdd={() => {}} />,
  'tabs-plain': (c) => <GlassBrowserTabs variant="plain" className={c} aria-label="Pages" defaultItems={tabs} />,
  gradient: (c) => <GlassGradientPicker className={c} />,
  'gradient-panel': (c) => <GlassGradientPanel className={c} presets={['linear-gradient(90deg, red, blue)', 'linear-gradient(90deg, green, blue)']} />,
}
const lock = (c: string) => <div style={{ position: 'relative', height: 500 }}><p>Under</p><GlassLockScreen inline className={c} wallpaper={<div style={{ background: '#446' }} />} /></div>
const ROW = /^(flex-1|grow|w-full max-w-sm row)$/
const BOX: Record<string, any> = { row: { display: 'flex', gap: 8 }, col: { display: 'flex', flexDirection: 'column' }, grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }, block: { position: 'relative' } }
export function One() {
  const [{ c, w, box }, set] = useState({ c: '', w: 600, box: 'block' })
  ;(window as any).put = set
  return (
    <div>
      {Object.entries(all).map(([k, make]) => (
        <div key={k} data-k={k} style={{ width: w, marginBottom: 20, ...BOX[box] }}>
          {box === 'row' && <span style={{ flexShrink: 0 }}>Beside</span>}
          {make(c)}
        </div>
      ))}
      <div data-k="REF" style={{ width: w, ...BOX[box] }}>{box === 'row' && <span style={{ flexShrink: 0 }}>Beside</span>}<div className={c}>x</div></div>
      <div data-k="REF0" style={{ width: w, ...BOX[box] }}>{box === 'row' && <span style={{ flexShrink: 0 }}>Beside</span>}<div>x</div></div>
    </div>
  )
}
export const Lock = () => { const c = decodeURIComponent(new URLSearchParams(location.search).get('d')!.split('/')[2] ?? ''); return lock(c) }
import { GlassButton } from '@/components/liquid-glass/glass-button'
all.button = (c) => <GlassButton className={c}>Buy</GlassButton>
all.soft = (c) => <GlassSoftButton className={c}>Buy</GlassSoftButton>
