import { useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import Basic from '@/docs/demos/glass-battery-basic'
import Devices from '@/docs/demos/glass-battery-devices'
const W = window as any
const B: any = GlassBattery
export function Ends() {
  const [o, set] = useState<any>({}); W.set = set
  return <div style={{ width: 300 }}><B data-testid="b" id="x" value={80} aria-label="Phone" {...o} /></div>
}
export const Demos = () => <div className="grid gap-8"><Basic /><Devices /><div className="flex flex-wrap items-end gap-6"><B size="lg" value={64} charging label="Phone" /><B size="lg" value={3} label="Nearly" /><B size="lg" value={null} label="None" /><B size="lg" tube={false} value={50} color="#8844ee" label="Plain" /><B size="md" value={64} charging label="Phone" /><B value={100} aria-label="Full" /></div></div>
