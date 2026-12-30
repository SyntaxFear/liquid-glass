import { GlassMap } from '@/components/liquid-glass/glass-map'

const places = [
  { id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: 'Open day and night' },
]

export default function X() { return (<>
<GlassMap
  aria-label="Our shops"
  tiles="https://tiles.example.com/{z}/{x}/{y}{r}.png"
  attribution={<a href="https://example.com/copyright">© Example Maps</a>}
  places={places}
  className="h-96"
/>

</>) }
