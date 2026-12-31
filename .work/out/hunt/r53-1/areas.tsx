import A from '@/docs/demos/glass-scroll-area-basic'
import V from '@/docs/demos/glass-virtual-list-basic'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
export const Areas = () => <div className="grid gap-6 bg-white p-6 text-neutral-900 sm:grid-cols-2"><A /><V /><GlassScrollArea className="h-40"><div className="grid gap-4 p-1">{Array.from({ length: 12 }, (_, i) => <div key={i} className="flex gap-3"><GlassButton>Button {i}</GlassButton><GlassCopyButton value="x" /></div>)}<GlassSelect label="In it" options={['a', 'b', 'c'].map((v) => ({ value: v, label: v }))} /></div></GlassScrollArea></div>
export const Names = () => <div className="p-10"><GlassField name="w"><GlassFieldLabel>Where</GlassFieldLabel><GlassCascader options={[{ value: 'a', label: 'A', children: [{ value: 'b', label: 'B' }] }]} /></GlassField><span id="out">Outside</span><GlassCascader aria-labelledby="out" options={[{ value: 'a', label: 'A' }]} /><GlassCascader aria-label="Own" options={[{ value: 'a', label: 'A' }]} /></div>
