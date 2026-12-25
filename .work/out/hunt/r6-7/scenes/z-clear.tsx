import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
export default function S() { return <div className="flex flex-col gap-8 p-10 bg-stage"><GlassInput clearable aria-label="a" defaultValue="hello" /><GlassCombobox clearable aria-label="b" options={[{ value: 'x', label: 'hello' }]} defaultValue="x" /></div> }
