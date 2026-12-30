import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
export const Mix = () => <div className="w-[520px]"><GlassOrgChart aria-label="G" items={[{ value: 'a', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'b', label: 'محمد علي', description: 'المطبخ' }, { value: 'c', label: 'Tom', description: 'حديقة' }] }]} /></div>
