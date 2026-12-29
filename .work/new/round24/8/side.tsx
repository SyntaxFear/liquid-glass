import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
const w = globalThis as any
const shops = [{ id: 'a', label: 'Rustaveli', lat: 41.6, lng: 44.6 }, { id: 'b', label: 'Sagarejo', lat: 41.8, lng: 45 }, { id: 'c', label: 'Kutaisi', lat: 42.3, lng: 42.7 }]
/** A list of shops; a press on one opens the panel beside it, with the map at that shop. `kept`: the map is in the page from the start. */
function Shops({ kept }: { kept?: boolean }) {
  const [id, set] = useState<string | null>(null), ref = useRef<GlassMapHandle>(null)
  useEffect(() => { w.map = ref }, [])
  return <div className="flex h-[420px] gap-3"><div className="flex flex-col gap-2">{shops.map((s) => <GlassButton key={s.id} onClick={() => set(s.id)}>{s.label}</GlassButton>)}</div>
    <aside style={{ width: id ? 420 : 0, transition: 'width .3s', overflow: 'hidden' }}>{(id || kept) && <GlassMap ref={ref} aria-label="Shops" className="size-full" places={shops} selected={id} onSelectedChange={set} />}</aside></div>
}
export const Fresh = () => <Shops />
export const Kept = () => <Shops kept />
