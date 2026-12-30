import { useState } from 'react'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassAmount, useMoney } from '@/components/liquid-glass/glass-money'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const kmh = { style: 'unit', unit: 'kilometer-per-hour' } as const
export const Scene = () => {
  const [n, set] = useState(1), money = useMoney('AED')
  return <div className="flex flex-wrap items-center gap-6">
    <GlassButton onClick={() => set(n + 1)}>+</GlassButton>
    <GlassGauge value={86 + n} max={200} size="lg" format={kmh} aria-label="speed" />
    <GlassGauge value={1200000 * n} max={9000000} size="lg" aria-label="people" />
    <GlassStat label="Sold" value={1200000 * n} format={{ notation: 'compact' }} />
    <GlassBattery value={60 + n} aria-label="b" size="lg" format={{ style: 'unit', unit: 'minute', unitDisplay: 'short' }} />
    <GlassAmount value={249 * n} text={money(249 * n)} />
    <GlassKnob aria-label="k" value={50 + n} max={200} format={kmh} />
    <p data-plain="">{new Intl.NumberFormat(typeof document === 'undefined' ? 'en' : document.documentElement.lang, kmh).format(86 + n)}</p>
  </div>
}
