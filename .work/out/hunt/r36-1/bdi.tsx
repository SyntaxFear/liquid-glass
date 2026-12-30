import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
export const Names = () => <GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'תמונות', value: 46e9 }, { label: 'סרטים', value: 31e9 }]} freeLabel="פנוי" valueLabel={(a, b) => `${a} מתוך ${b}`} className="w-72" />
const D = [{ label: 'الصور', value: 46e9 }, { label: 'مقاطع', value: 31e9 }]
export const Ar = () => <div className="grid gap-4"><GlassStorageMeter id="a" label="آيفون" max={128e9} data={D} freeLabel="متاح" valueLabel={(a, b) => `${a} من ${b}`} className="w-72" /><GlassStorageMeter id="b" label="آيفون" max={128e9} data={D} freeLabel="متاح" valueLabel={(a, b) => `${a} من ${b}`} className="w-30" /></div>
