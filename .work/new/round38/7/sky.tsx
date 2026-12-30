import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Stage } from './one'
const svg = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400"><rect width="800" height="400" fill="${a}"/><circle cx="250" cy="150" r="130" fill="${b}"/></svg>`)}`
const SKY = { Bergen: ['#1e3a8a', '#93c5fd'], Nairobi: ['#f59e0b', '#dc2626'] } as any
// A page of cities: another city, another sky behind the pane.
const City = ({ kind }: { kind: 'img' | 'class' | 'style' | 'own' }) => <Stage first={{ place: 'Bergen', t: 6 }}>{(s) => {
  const [a, b] = SKY[s.place]
  return <div className="relative isolate flex h-96 w-[760px] items-center justify-center gap-6 overflow-hidden rounded-3xl" style={kind === 'own' ? { background: a } : undefined}>
    {kind === 'img' && <img alt="" src={svg(a, b)} className="absolute inset-0 -z-10 size-full object-cover" />}
    {kind === 'class' && <div className={`absolute inset-0 -z-10 ${s.place === 'Bergen' ? 'bg-blue-900' : 'bg-amber-500'}`} />}
    {kind === 'style' && <div className="absolute inset-0 -z-10" style={{ background: a }} />}
    <GlassWeatherCard variant="glass" place={s.place} temperature={s.t} condition="clear" className="w-64" />
    <GlassCard className="p-5">A card</GlassCard><GlassButton>Button</GlassButton></div> }}</Stage>
export const Img = () => <City kind="img" />
export const Class = () => <City kind="class" />
export const Style = () => <City kind="style" />
export const Ground = () => <City kind="own" />
