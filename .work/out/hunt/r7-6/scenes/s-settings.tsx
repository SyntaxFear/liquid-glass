import { useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const o = [{ value: 'a', label: 'General' }, { value: 'b', label: 'Sounds' }, { value: 'c', label: 'Privacy' }, { value: 'd', label: 'Storage' }]
export default function S() {
  const [t, setT] = useState('a'), [v, setV] = useState(40), [k, setK] = useState(60), [s, setS] = useState(true)
  return (
    <div className="mx-auto grid max-w-3xl gap-5 px-4 py-10 text-neutral-900 sm:grid-cols-[13rem_1fr] dark:text-white">
      <GlassListbox aria-label="Settings" options={o} defaultValue="b" className="w-full" />
      <div className="flex min-w-0 flex-col gap-5">
        <GlassTabs aria-label="Whose" value={t} onValueChange={setT} options={[{ value: 'a', label: 'This Mac' }, { value: 'b', label: 'All devices' }]} />
        <GlassPanel className="p-5 text-sm leading-5">
          <h2 className="text-[17px] leading-6 font-semibold">Sounds</h2>
          <div className="mt-4 flex flex-col gap-4">
            <Switch label="Play a sound for messages" checked={s} onChange={setS} />
            <RangeSlider label="Volume" value={v} onChange={setV} />
            <GlassSeparator />
            <div className="flex items-center justify-between gap-4"><span>Alert sound</span><GlassSelect label="Alert sound" options={o} defaultValue="a" size="sm" className="w-40" /></div>
            <div className="flex items-center justify-between gap-4"><span>Balance</span><GlassKnob aria-label="Balance" value={k} onValueChange={setK} size="sm" /></div>
            <div className="flex items-center justify-between gap-4"><span>Output</span><GlassToggleGroup aria-label="Output" defaultValue="l" size="sm"><GlassToggleGroupItem value="l">Left</GlassToggleGroupItem><GlassToggleGroupItem value="b">Both</GlassToggleGroupItem><GlassToggleGroupItem value="r">Right</GlassToggleGroupItem></GlassToggleGroup></div>
            <Progress label="Space used" value={64} />
            <div className="flex justify-end gap-2"><GlassSoftButton>Reset</GlassSoftButton><GlassSoftButton variant="solid">Save</GlassSoftButton></div>
          </div>
          <GlassSeparator className="my-3" />
          <GlassCollapsible defaultOpen><GlassCollapsibleTrigger>Advanced</GlassCollapsibleTrigger><GlassCollapsibleContent>Echo is kept under 40 ms.</GlassCollapsibleContent></GlassCollapsible>
        </GlassPanel>
        <GlassItemGroup aria-label="People">
          <GlassItem media={<GlassAvatar name="Ana Beridze" aria-hidden />} title="Ana Beridze" description="May send sounds" selected onClick={() => {}} />
          <GlassItem media={<GlassAvatar name="Kwame Mensah" aria-hidden />} title="Kwame Mensah" description="Silent until eight" onClick={() => {}} />
        </GlassItemGroup>
        <GlassAlert title="Microphone is off">Turn it on in the system settings.</GlassAlert>
      </div>
    </div>
  )
}
