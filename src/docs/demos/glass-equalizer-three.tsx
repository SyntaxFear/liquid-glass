import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'

// Three bands with names of their own, from 0 to 100 percent and without the curve: the levels of a small mixer.
export default function Demo() {
  return (
    <GlassEqualizer
      aria-label="Mixer"
      className="h-56 w-48"
      bands={['Voice', 'Music', 'Room']}
      min={0}
      max={1}
      step={0.05}
      format={{ style: 'percent' }}
      curve={false}
      defaultValue={[0.8, 0.45, 0.2]}
    />
  )
}
