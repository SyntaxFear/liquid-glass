import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const o = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]
export const S = () => <div className="flex gap-3 p-4"><div className="h-20 w-8" /><GlassTabs aria-label="x" options={o} defaultValue="a" /><GlassButtonGroup aria-label="y"><GlassButtonGroupItem>One</GlassButtonGroupItem><GlassButtonGroupItem>Two</GlassButtonGroupItem></GlassButtonGroup><GlassInput aria-label="i" className="w-40" /><GlassButton>b</GlassButton></div>
