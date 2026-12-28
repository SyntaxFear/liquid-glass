import { GlassMap, type GlassMapPlace, type GlassMapShape } from '@/components/liquid-glass/glass-map'

// The coast of an island that is nowhere: in your app these are the points you have.
const coast = Array.from({ length: 90 }, (_, i): [number, number] => {
  const turn = (i / 90) * 2 * Math.PI
  const far = 1 + 0.07 * Math.sin(3 * turn + 1) + 0.04 * Math.sin(5 * turn)
  return [38.2 + 0.0255 * far * Math.sin(turn), -33 + 0.052 * far * Math.cos(turn)]
})
const shapes: GlassMapShape[] = [
  {
    kind: 'area',
    color: '#7a9a6b',
    label: 'The island',
    points: coast,
  },
  {
    label: 'The walk, 7 km',
    points: [[38.2226, -32.9983], [38.2169, -32.9949], [38.2145, -32.9871], [38.2081, -32.9794], [38.2014, -32.9803], [38.1987, -32.9889], [38.1936, -32.9966], [38.1926, -33.0069], [38.1973, -33.0146], [38.2027, -33.0215], [38.2007, -33.0283], [38.1939, -33.0318], [38.1872, -33.0258], [38.1842, -33.0129], [38.1831, -33.0034]],
  },
]
const places: GlassMapPlace[] = [
  { label: 'Start', lat: 38.2226, lng: -32.9983, icon: 'A', color: '#168529', detail: 'North Pier, 9:30' },
  { label: 'Lunch', lat: 38.1987, lng: -32.9889, icon: 'B', color: '#b84a00', detail: 'Market Hall, 12:00' },
  { label: 'End', lat: 38.1831, lng: -33.0034, icon: 'C', color: '#c81e2a', detail: 'Harbour Café, 15:00' },
]

// No pictures at all: a plain ground, an area for the coast and a line for the way. With no view given, the map
// shows all of it, and 0 on the keyboard shows it again.
export default function Demo() {
  return <GlassMap aria-label="A walk across the island" shapes={shapes} places={places} />
}
