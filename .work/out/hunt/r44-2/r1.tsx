import { useEffect, useState } from 'react'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassFooter, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
const A = [[{ from: 'a', to: 'm', value: 6 }, { from: 'b', to: 'm', value: 4 }, { from: 'm', to: 'x', value: 7 }, { from: 'm', to: 'y', value: 3 }], [{ from: 'a', to: 'm', value: 2 }, { from: 'b', to: 'm', value: 8 }, { from: 'm', to: 'x', value: 1 }, { from: 'm', to: 'y', value: 9 }]]
const T = [{ value: 'ana', label: 'Ana', children: [{ value: 'bo', label: 'Bo', children: [{ value: 'di', label: 'Di' }, { value: 'ed', label: 'Ed' }] }, { value: 'cy', label: 'Cy' }] }]
export const All = () => { const [n, set] = useState(0); useEffect(() => void ((window as any).turn = () => set((x) => 1 - x)), []); return <div className="flex max-w-xl flex-col gap-4"><GlassAppSwitcher apps={['Mail', 'Docs', 'Pay'].map((l) => ({ value: l, label: l, color: '#1e6ef4' }))} defaultValue="Mail" /><GlassSankeyChart aria-label="s" height={150} data={A[n]} active="m" /><GlassStorageMeter label="Disk" data={[{ label: 'P', value: n ? 9e9 : 41e9 }, { label: 'Q', value: 20e9 }]} max={128e9} /><GlassOrgChart aria-label="o" items={T} defaultValue="ed" /><GlassFooter variant="glass"><GlassFooterLinks><GlassFooterGroup title="Trips"><GlassFooterLink href="#">One</GlassFooterLink></GlassFooterGroup></GlassFooterLinks></GlassFooter></div> }
