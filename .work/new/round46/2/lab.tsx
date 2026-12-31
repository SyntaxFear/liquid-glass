import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const I = [{ name: 'sun', icon: <b>S</b> }, { name: 'bus', icon: <b>B</b> }]
export const F = () => <div className="flex flex-col gap-4 p-4"><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField><GlassField><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={I} /></GlassField><GlassField><GlassFieldLabel>Month</GlassFieldLabel><GlassMonthPicker /></GlassField><GlassField><GlassFieldLabel>Place</GlassFieldLabel><GlassCascader options={[{ value: 'a', label: 'Apple' }, { value: 'b', label: 'Berry' }]} /></GlassField><GlassField><GlassFieldLabel>Fruit</GlassFieldLabel><GlassSelect aria-label="Fruit" options={[{ value: 'a', label: 'Apple' }, { value: 'b', label: 'Berry' }]} /></GlassField></div>
