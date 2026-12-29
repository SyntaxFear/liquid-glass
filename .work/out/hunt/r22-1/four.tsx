import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { useState } from 'react'
export const Row = () => <div className="grid w-80 gap-3">
  <GlassField><GlassFieldLabel>Sel</GlassFieldLabel><GlassSelect className="w-full" options={[{ value: 'a', label: 'Europe' }]} /></GlassField>
  <GlassField><GlassFieldLabel>Cas</GlassFieldLabel><GlassCascader className="w-full" options={[{ value: 'a', label: 'Europe', children: [{ value: 'b', label: 'France' }] }]} /></GlassField>
  <GlassCascader className="w-full" defaultValue={['a', 'b']} options={[{ value: 'a', label: 'Europe', children: [{ value: 'b', label: 'France' }] }]} />
  <GlassCombobox aria-label="c" className="w-full" defaultValue="a" options={[{ value: 'a', label: 'Europe' }]} />
  <GlassCombobox aria-label="c" className="w-full" options={[{ value: 'a', label: 'Europe' }]} />
  <GlassCountryPicker aria-label="d" className="w-full" /></div>
export const CasLate = () => { const [v, set] = useState<string[] | null>(['x', 'y']); const [o, setO] = useState<any[]>([]); (window as any).later = () => setO([{ value: 'x', label: 'Folder X', children: [{ value: 'y', label: 'Folder Y' }] }]); return <GlassCascader aria-label="Folder" options={o} value={v} onValueChange={set} /> }
