import { useEffect, useState } from 'react'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
/** Batteries of a fleet: the server says each 400 ms; one goes silent, the unit is changed. */
export const Fleet = () => {
  const [v, set] = useState<(number | null)[]>([null, null, null]), [f, sf] = useState(false)
  useEffect(() => { let i = 0; const t = setInterval(() => { i++; set(i > 8 ? [104, null, -12] : [20 + i * 9, 95 - i * 11, i * 3]) }, 400); return () => clearInterval(t) }, [])
  return <main className="p-4"><GlassButton onClick={() => sf(!f)}>Unit</GlassButton><GlassPanel className="mt-4 grid grid-cols-3 gap-4 p-4">{v.map((x, i) => <GlassGauge key={i} label={'Van ' + i} value={x == null ? null : f ? x * 1.8 + 32 : x} min={f ? 32 : 0} max={f ? 212 : 100} target={f ? 140 : 60} format={(n) => `${Math.round(n)}°${f ? 'F' : 'C'}`} showRange zones={[{ from: f ? 32 : 0, label: 'Low', tone: 'red' }, { from: f ? 100 : 38, label: 'Good', tone: 'green' }]} />)}</GlassPanel></main>
}
export const Head = () => <main className="p-4"><header className="flex items-center justify-between gap-3"><b>Harbour</b><GlassGauge label="Humidity" value={72} className="w-full" /></header></main>
