import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
export default function Demo() {
  return <div className="grid gap-4">{(['stacked', 'split'] as const).map((l) => <GlassNumberInput key={l} aria-label={l} layout={l} disabled defaultValue={5} min={0} max={5} />)}</div>
}
