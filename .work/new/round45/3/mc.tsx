'use client'
import { useState } from 'react'
import { GlassMap } from '@/components/liquid-glass/glass-map'
const w = window as any; w.log ??= []
const PL = [{ id: 'a', label: 'Aaa', lat: 41.6934, lng: 44.8015 }, { id: 'b', label: 'Bbb', lat: 41.7215, lng: 44.7985 }]
export function One() {
  const [v, setV] = useState({ lat: 41.7, lng: 44.8, zoom: 13 })
  return <GlassMap aria-label="Shops" places={PL} value={v} onValueChange={setV} onValueCommit={(x) => w.log.push(['commit', +x.lat.toFixed(4), +x.lng.toFixed(4), x.zoom])} onSelectedChange={(s) => w.log.push(['sel', s])} className="h-96" />
}
