import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'

// What time it is, where you are. Every second the upper half of the last plate falls over its middle and
// brings the new number down. A width of yours, here up to `max-w-md`, makes all of it larger or smaller.
export default function Demo() {
  return <GlassFlipClock seconds aria-label="Local time" className="w-full max-w-md" />
}
