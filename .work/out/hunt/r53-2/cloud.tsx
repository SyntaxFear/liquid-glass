import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
export function Cloud() { return <div className="p-10"><GlassWordCloud aria-label="Words" data={[{ label: 'wood', value: 9 }, { label: 'rain', value: 27 }, { label: 'ropes', value: 45 }]} /></div> }
