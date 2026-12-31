import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const All = ({ n }: { n: number }) => <div className="grid w-[420px] gap-3 p-3 text-neutral-900 dark:text-white"><div className="flex items-center gap-4"><GlassSpinner size="lg" /><Glyph name="trash" /><Glyph name="arrow-up" /><GlassProgressCircle aria-label="p" value={n} /><GlassBattery value={n} charging={n > 50} /></div><div className="flex items-center gap-4"><GlassGauge aria-label="g" value={n} className="w-32" /><GlassAnalogClock size="sm" value={new Date('2026-10-16T10:10:00')} /><GlassJoystick aria-label="j" /></div><GlassFunnelChart aria-label="f" height={90} data={[{ label: 'A', value: 10 }, { label: 'B', value: n / 10 }]} /></div>
export function Kit() { const [n, set] = useState(30), [on, setOn] = useState(false); return <main className="p-4"><button onClick={() => { set(80); setTimeout(() => setOn(true), 900) }}>go</button><div className="flex gap-8"><All n={n} /><div className="relative"><All n={n} /><GlassCard key={String(on)} surface="clear" optics={{ } as any} className="absolute inset-0" /></div></div></main> }
const parts = Array.from({ length: 900 }, (_, i) => i)
export function Many() { const [c, set] = useState('#333'); return <main className="p-4"><button onClick={() => set('#0088ff')}>go</button><div className="relative w-[600px]"><svg viewBox="0 0 600 300" className="block w-full" style={{ color: c }}>{parts.map((i) => <circle key={i} cx={(i % 45) * 13 + 8} cy={Math.floor(i / 45) * 14 + 8} r="4" className="fill-current" />)}</svg><GlassCard surface="clear" className="absolute inset-4" /></div></main> }
export function Late() { const [on, set] = useState(false); return <main className="p-4"><button onClick={() => set(!on)}>go</button><div className="relative w-60 p-6"><GlassBattery value={60} charging={on} size="md" /><GlassCard surface="clear" className="absolute inset-0" /></div></main> }
