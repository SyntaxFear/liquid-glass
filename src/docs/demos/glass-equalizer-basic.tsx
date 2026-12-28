import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'

// Six bands from 60 Hz to 15 kHz, up to 12 dB louder or softer. Pull a drop, or press where it should go; a double press puts it
// back. With the keyboard ← and → go from band to band, ↑ and ↓ change it.
export default function Demo() {
  return <GlassEqualizer aria-label="Equalizer" defaultValue={[5, 3, -1, -3, 1, 4]} />
}
