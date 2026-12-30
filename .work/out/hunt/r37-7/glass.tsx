import { useState } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'

import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
const Row = ({ children }: any) => <div className="flex items-center gap-4">{children}</div>
const Ground = ({ children }: any) => <div className="relative isolate flex w-full flex-col gap-5 p-4"><span className="absolute top-0 left-0 -z-10 h-full w-1/3 bg-[#ffb340]" /><span className="absolute top-0 right-0 -z-10 h-full w-1/4 bg-[#0a84ff]" />{children}</div>
export function Fields() {
  const [v, set] = useState('Nino')
  return <Ground><Row><GlassInput aria-label="Name" value={v} onValueChange={set} /></Row><Row><GlassCascader aria-label="Topic" options={[{ value: 'a', label: 'A stay', children: [{ value: 'b', label: 'Room' }] }]} defaultValue={['a', 'b']} className="w-72" /></Row><Row><GlassCombobox aria-label="Town" defaultValue="a" options={[{ value: "a", label: "Batumi" }, { value: "b", label: "Kutaisi" }]} /></Row></Ground>
}
export function Bars() {
  const [t, setT] = useState('a')
  return <Ground><Row><GlassTabs aria-label="Which" value={t} onValueChange={setT} options={[{ value: 'a', label: 'Open' }, { value: 'b', label: 'Done for good' }, { value: 'c', label: 'All' }]} /></Row><GlassBrowserTabs aria-label="Letters" defaultItems={[{ value: 'h', label: 'Home', pinned: true }, { value: 'a', label: 'The label printer' }, { value: 'b', label: 'Heizung' }]} defaultValue="a" /><Row><GlassWorkspaceSwitcher workspaces={[{ value: 'b', name: 'Hotel Batumi' }]} /><GlassButton>Send</GlassButton><GlassLanguageSwitcher languages={['en', 'ar']} value="en" /><GlassNotificationBell defaultItems={[{ id: 'a', title: 'One' }]} /></Row><Row><Switch label="On" checked /></Row></Ground>
}
