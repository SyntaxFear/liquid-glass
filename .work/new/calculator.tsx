import { useState } from 'react'

import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])

export const Basic = () => <GlassCalculator onValueChange={log('said')} onResult={(v, sum) => log('done')([v, sum])} />
export const Many = () => (
  <div className="flex flex-wrap items-start gap-4">
    {(['sm', 'md', 'lg'] as const).map((size, i) => (
      <GlassCalculator key={size} size={size} aria-label={size} defaultValue={[0, 1234.5, -987654.321][i]} />
    ))}
  </div>
)
export const Long = () => <GlassCalculator size="sm" defaultValue={-123456.789012} />
export const Refusing = () => {
  const [v, set] = useState<any>(12)
  w.set = set
  return <GlassCalculator value={v} onValueChange={(next) => { log('said')(next); if (next !== null && next <= 100) set(next) }} />
}
export const Late = () => {
  const [v, set] = useState<number | null>(0)
  return <><GlassCalculator value={v} onValueChange={(next) => setTimeout(() => set(next), 80)} /><output>{String(v)}</output></>
}
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}><input name="a" defaultValue="1" /><GlassCalculator /></form>
export const InPopover = () => (
  <GlassPopover>
    <GlassPopoverTrigger>Open</GlassPopoverTrigger>
    <GlassPopoverContent aria-label="Sum"><GlassCalculator size="sm" className="w-full" /></GlassPopoverContent>
  </GlassPopover>
)
export const Own = () => {
  const [off, set] = useState(false)
  w.off = set
  return <GlassCalculator id="mine" data-x="1" className="h-[30rem] w-full max-w-90 rounded-none" labels={{ error: 'No' }} disabled={off} onCopy={() => log('copies')(1)} />
}
