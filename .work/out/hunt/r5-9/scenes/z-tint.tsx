import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
const items = ['Apples', 'Pears', 'Plums', 'Figs'].map((l) => ({ value: l, label: l }))
export default function S() {
  return (
    <div className="relative isolate w-full" style={{ height: 420 }}>
      <div className="absolute inset-0 -z-10">{Array.from({ length: 21 }, (_, i) => <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: i * 20, height: 10, background: ['#e33', '#36f', '#2a4'][i % 3] }} />)}</div>
      <div className="flex items-start gap-6 p-4">
        <GlassSearch material="tinted" className="w-72 bg-emerald-600 text-white" {...({ items, layers: [{ value: 'f', label: 'Fruit', items }], 'aria-label': 'S' } as any)} />
        <GlassSplitButton surface="liquid" tint={0.6} aria-label="Send" actions={items} onAction={() => {}} {...({} as any)} />
        <GlassCombobox surface="liquid" options={items} aria-label="C" className="w-48" {...({} as any)} />
      </div>
    </div>
  )
}
