import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'

export default function X() { return (<>
<GlassFlipClock seconds aria-label="Local time" />

// Somewhere else, in twenty-four hours, with its name under it:
<GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={false} />

// As wide as its place, and as large as that makes it:
<GlassFlipClock className="w-full" />

</>) }
