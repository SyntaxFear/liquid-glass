import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
const o = [{ value: 'a', label: 'Harbour' }, { value: 'b', label: 'Market' }]
export const Scene = () => <div className="w-[640px] p-6"><GlassTransferList options={o} label="Places" empty={<p data-own="">Pick places on the left, they come here.</p>} /></div>
