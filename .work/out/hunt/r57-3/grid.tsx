import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const o = [{ value: 'a', label: 'A' }]
const K: Record<string, any> = { font: <GlassFontPicker aria-label="f" className="w-full" />, fontV: <GlassFontPicker aria-label="f" defaultValue="Georgia" className="w-full" />, fontPlain: <GlassFontPicker aria-label="f" />, combo: <GlassCombobox aria-label="c" options={o} className="w-full" />, comboV: <GlassCombobox aria-label="c" defaultValue="a" options={o} className="w-full" />, country: <GlassCountryPicker aria-label="k" className="w-full" />, input: <GlassInput aria-label="i" className="w-full" />, inputV: <GlassInput aria-label="i" defaultValue="Georgia" className="w-full" />, number: <GlassNumberInput aria-label="n" className="w-full" /> }
export const S = () => <div className="flex flex-col gap-4">{Object.entries(K).map(([k, e]) => <div key={k} data-k={k} className="grid gap-4 md:grid-cols-2"><GlassPanel className="flex flex-col gap-4 p-5">{e}</GlassPanel></div>)}</div>
