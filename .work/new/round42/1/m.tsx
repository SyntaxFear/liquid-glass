'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassMap, type GlassMapHandle, type GlassMapPlace, type GlassMapView } from '@/components/liquid-glass/glass-map'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const log = (...a: unknown[]) => ((window as any).log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const HOMES = Array.from({ length: 30 }, (_, i) => ({ id: `h${i}`, label: `Home ${i}`, lat: 41.69 + (i % 6) * 0.004, lng: 44.75 + Math.floor(i / 6) * 0.01, price: 50 + i * 5 }))
const inside = (v: GlassMapView) => HOMES.filter((h) => Math.abs(h.lat - v.lat) < 150 / 2 ** (v.zoom - 0) && Math.abs(h.lng - v.lng) < 700 / 2 ** v.zoom)
/** A house search: the server answers for the part of the map that is seen. */
export function Search() {
  const map = useRef<GlassMapHandle>(null)
  const [view, setView] = useState<GlassMapView>({ lat: 41.7, lng: 44.77, zoom: 14 })
  const [homes, setHomes] = useState<typeof HOMES>([]); const [at, setAt] = useState<string | null>(null); const [cheap, setCheap] = useState(false)
  const load = (v: GlassMapView) => { log('commit', v); void wait(600).then(() => setHomes(inside(v))) }
  useEffect(() => load(view), [])
  const shown: GlassMapPlace[] = homes.filter((h) => !cheap || h.price < 100).map((h) => ({ ...h, detail: <span>${h.price} <a href="#x">See it</a></span> }))
  return <div className="flex flex-col gap-3"><div className="flex gap-2"><button onClick={() => setCheap(!cheap)}>cheap</button><span id="n">{shown.length}</span><span id="at">{String(at)}</span></div>
    <GlassMap ref={map} aria-label="Homes" value={view} onValueChange={setView} onValueCommit={load} places={shown} selected={at} onSelectedChange={(id) => { log('sel', id); setAt(id) }} minZoom={10} maxZoom={17} actions={<GlassButtonGroupItem aria-label="All homes" onClick={() => map.current?.fit()}>A</GlassButtonGroupItem>} className="h-[26rem]" />
    <div className="h-[900px]">more</div></div>
}
/** In a sheet, over another map; the places change as one looks. */
export function Sheet() {
  const [open, setOpen] = useState(false); const [car, setCar] = useState(0)
  useEffect(() => { const t = setInterval(() => setCar((n) => n + 1), 500); return () => clearInterval(t) }, [])
  return <div><GlassMap aria-label="Page" places={HOMES.slice(0, 3)} className="h-60" /><button onClick={() => setOpen(true)}>Track</button><GlassSheet open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Your parcel</GlassSheetTitle><GlassMap aria-label="Track" defaultValue={{ lat: 41.7, lng: 44.77, zoom: 15 }} shapes={[{ points: [[41.7, 44.77], [41.7 + car * 0.0002, 44.77 + car * 0.0002]] }]} places={[{ id: 'car', label: 'Courier', lat: 41.7 + car * 0.0002, lng: 44.77 + car * 0.0002, detail: `${car} steps` }]} className="h-72" /><GlassWeatherCard place="There" temperature={car} condition="rain" /><GlassChip>Soon</GlassChip></GlassSheetContent></GlassSheet></div>
}
