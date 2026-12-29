import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
const items = ['A', 'B', 'C', 'D'].map((x) => ({ label: x, icon: <b>{x}</b> }))
export const Map = () => <div style={{ position: 'relative', width: 600, height: 400, background: '#cde' }}><GlassRadialMenu label="Pin" items={items} className="absolute" style={{ left: 300, top: 200 }} /></div>
export const Ok = () => <div style={{ position: 'relative', width: 600, height: 400, background: '#cde' }}><GlassRadialMenu label="Pin" items={items} className="absolute left-[300px] top-[200px]" /></div>
