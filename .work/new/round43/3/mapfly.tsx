import { useRef, useState } from 'react'
import { GlassMap, type GlassMapHandle, type GlassMapView } from '@/components/liquid-glass/glass-map'
const W = () => window as any
const places = [
  { id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015 },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985 },
]
// The example of the page's 'Where it looks', as it stands.
export function View() {
  const map = useRef<GlassMapHandle>(null); W().map = map
  const [view, setView] = useState<GlassMapView>({ lat: 41.7, lng: 44.8, zoom: 13 }); W().view = view; W().setView = setView
  return <GlassMap ref={map} value={view} onValueChange={setView} places={places} />
}
