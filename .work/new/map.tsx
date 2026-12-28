import { useRef, useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassMap, type GlassMapHandle, type GlassMapPlace, type GlassMapTile, type GlassMapView } from '@/components/liquid-glass/glass-map'

declare global {
  interface Window {
    facts: Record<string, unknown>
    asked: string[]
    map?: GlassMapHandle | null
  }
}
const say = (key: string, value: unknown) => typeof window !== 'undefined' && ((window.facts ??= {})[key] = value)
const count = (key: string) => say(key, Number((window.facts ??= {})[key] ?? 0) + 1)

/** Tiles that say who they are, drawn here: no server is ever asked. */
const tiles = (tile: GlassMapTile) => {
  ;(window.asked ??= []).push(`${tile.z}/${tile.x}/${tile.y}${tile.dark ? ' dark' : ''}`)
  const [ground, line] = tile.dark ? ['#26282c', '#4a4e57'] : (tile.x + tile.y) % 2 ? ['#dfe9d8', '#fff'] : ['#e9e4d8', '#fff']
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${ground}" d="M0 0h256v256H0z"/><path stroke="${line}" stroke-width="10" d="M0 128h256M128 0v256"/></svg>`)}`
}
const places: GlassMapPlace[] = [
  { id: 'old', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
  { id: 'park', label: 'City Park', lat: 41.712, lng: 44.78, color: '#1f9d55' },
  { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: <a href="#there">How to get there</a> },
]

export const Basic = () => <GlassMap aria-label="Our shops" tiles={tiles} places={places} attribution="Drawn here" />
export const Plain = () => <GlassMap />
export const Empty = () => <GlassMap aria-label="Nowhere" places={[]} shapes={[]} />

/** A thousand, two in one spot, and some that have no place. */
const many: GlassMapPlace[] = Array.from({ length: 1000 }, (_, i) => ({ label: `Shop ${i + 1}`, lat: 41.6 + ((i * 7919) % 1000) / 4000, lng: 44.6 + ((i * 104729) % 1000) / 2500 }))
export const Many = () => <GlassMap aria-label="All shops" tiles={tiles} places={many} />
export const ManyOne = () => <GlassMap aria-label="All shops" tiles={tiles} places={many} defaultSelected={many[500].id ?? '500'} />
export const Spot = () => (
  <GlassMap
    aria-label="One house"
    tiles={tiles}
    onSelectedChange={(id) => say('selected', id)}
    places={[
      { id: 'a', label: 'Dentist', lat: 41.7, lng: 44.8 },
      { id: 'b', label: 'Dentist', lat: 41.7, lng: 44.8 },
      { id: 'c', label: 'Lawyer', lat: 41.7, lng: 44.8, detail: 'Third floor' },
    ]}
  />
)
export const Bad = () => (
  <GlassMap
    aria-label="Bad numbers"
    defaultValue={{ lat: NaN, lng: 720, zoom: Infinity }}
    places={[
      { label: 'Nowhere', lat: NaN, lng: 3 },
      { label: 'Over the pole', lat: 95, lng: 10 },
      { label: 'Round the world', lat: 10, lng: 370 },
    ]}
  />
)
export const Long = () => (
  <GlassMap
    aria-label="Long names"
    tiles={tiles}
    defaultSelected="0"
    places={[
      { label: 'Donaudampfschifffahrtsgesellschaftskapitänskajütenmuseum an der Donaulände', lat: 48.2, lng: 16.37, detail: 'A very long line that says when it is open, on which days it is not, and what there is to be seen in every one of its rooms. '.repeat(6) },
      { label: 'متحف الفن الحديث في وسط المدينة', lat: 48.21, lng: 16.4 },
    ]}
  />
)
export const Dateline = () => (
  <GlassMap
    aria-label="Over the date line"
    places={[
      { label: 'Suva', lat: -18.14, lng: 178.44 },
      { label: 'Apia', lat: -13.83, lng: -171.76 },
    ]}
    shapes={[{ points: [[-18.14, 178.44], [-15, -178], [-13.83, -171.76]], label: 'The ship' }, { points: [] }, { points: [[1, 1]] }]}
    onValueCommit={(view) => say('view', view)}
  />
)

const start = { lat: 41.7, lng: 44.8, zoom: 13 }
export const Own = () => <GlassMap aria-label="Own" tiles={tiles} defaultValue={start} places={places} onValueChange={(view) => (say('view', view), count('changes'))} onValueCommit={(view) => (say('commit', view), count('commits'))} ref={(map) => void (window.map = map)} className="h-72 w-80 rounded-2xl" />

/** The view is the parent's: it says yes, says no, or rounds. */
function Held({ take }: { take: (view: GlassMapView, set: (view: GlassMapView) => void) => void }) {
  const [view, setView] = useState<GlassMapView>(start)
  say('value', view)
  return (
    <div>
      <GlassMap aria-label="Held" tiles={tiles} value={view} onValueChange={(next) => (count('changes'), say('told', next), take(next, setView))} className="h-72 w-80" />
      <button type="button" onClick={() => setView({ lat: 48.2, lng: 16.37, zoom: 11 })}>
        Vienna
      </button>
    </div>
  )
}
export const Controlled = () => <Held take={(view, set) => set(view)} />
export const Refusing = () => <Held take={() => {}} />
export const Rounding = () => <Held take={(view, set) => set({ lat: Math.round(view.lat * 100) / 100, lng: Math.round(view.lng * 100) / 100, zoom: Math.round(view.zoom) })} />
export const Late = () => <Held take={(view, set) => void setTimeout(() => set(view), 80)} />

export const Refuses = () => <GlassMap aria-label="Refuses" tiles={tiles} defaultValue={start} places={places} selected={null} onSelectedChange={(id) => say('selected', id)} />

/** Places that come, go and change under an open card. */
export function Changing() {
  const [list, setList] = useState(places)
  return (
    <div className="w-80">
      <GlassMap aria-label="Changing" tiles={tiles} defaultValue={{ ...start, zoom: 12 }} places={list} />
      <button type="button" onClick={() => setList((all) => all.slice(1))}>
        Fewer
      </button>
      <button type="button" onClick={() => setList((all) => all.map((place) => ({ ...place, label: `${place.label} 2` })))}>
        Rename
      </button>
    </div>
  )
}

/** In a page that scrolls. */
export const InPage = () => (
  <div>
    <p className="h-40">Above</p>
    <GlassMap aria-label="In a page" tiles={tiles} defaultValue={start} places={places} className="h-80 w-80" />
    <p className="h-[1600px]">Below</p>
  </div>
)
export const InDialog = () => (
  <GlassDialog>
    <GlassDialogTrigger>Open</GlassDialogTrigger>
    <GlassDialogContent title="Where">
      <GlassMap aria-label="In a dialog" tiles={tiles} defaultValue={start} places={places} className="h-64" />
      <GlassDialogClose>Done</GlassDialogClose>
    </GlassDialogContent>
  </GlassDialog>
)
export const Fixed = () => <GlassMap aria-label="Fixed" tiles={tiles} defaultValue={start} places={places} fixed />
export const Small = () => <GlassMap aria-label="Small" tiles={tiles} defaultValue={start} places={places} defaultSelected="old" className="h-40 w-60" />

/** Pictures that never come, and then do. */
export function Failing() {
  const works = useRef(false)
  return (
    <div>
      <GlassMap aria-label="Failing" tiles={(tile) => (works.current ? tiles(tile) : 'data:image/png;base64,nothing')} defaultValue={start} attribution="Drawn here" className="w-80" />
      <button type="button" onClick={() => (works.current = true)}>
        Mend
      </button>
    </div>
  )
}
export function Ground() {
  const [other, setOther] = useState(false)
  const [, again] = useState(0)
  return (
    <div>
      <GlassMap aria-label="Ground" tiles={other ? '/other/{z}/{x}/{y}{r}.png' : (tile) => tiles(tile)} defaultValue={start} className="w-80" />
      <button type="button" onClick={() => setOther(true)}>
        Other
      </button>
      <button type="button" onClick={() => again((n) => n + 1)}>
        Again
      </button>
    </div>
  )
}

/** A field on the card, and only a button of yours beside it. */
export const Field = () => (
  <GlassMap aria-label="Notes" controls={false} attribution="© The people who drew it" actions={<GlassButtonGroupItem aria-label="Where I am">I</GlassButtonGroupItem>} defaultSelected="a" places={[{ id: 'a', label: 'Here', lat: 41.7, lng: 44.8, detail: <input aria-label="Note" /> }]} />
)
export const Wide = () => <GlassMap aria-label="Two" places={[{ label: 'West', lat: 41.7, lng: 44.6 }, { label: 'East', lat: 41.71, lng: 45 }]} />
export const Begun = () => <GlassMap aria-label="Shops" tiles={tiles} places={[...places.slice(0, 1), { ...places[1], label: 'متحف' }, ...places.slice(2)]} defaultSelected="old" className="h-72 w-[388px]" />
export const FixedOpen = () => <GlassMap aria-label="Shops" fixed places={places} defaultSelected="old" />

/** Nothing at first, as before a server has answered. */
export function Coming({ shown = true }: { shown?: boolean }) {
  const [list, setList] = useState<GlassMapPlace[]>([])
  const [seen, setSeen] = useState(shown)
  return (
    <div className="w-80">
      <div hidden={!seen}>
        <GlassMap aria-label="Coming" tiles={tiles} places={list} />
      </div>
      <button type="button" onClick={() => setList(places)}>
        Come
      </button>
      <button type="button" onClick={() => setSeen(true)}>
        Show
      </button>
    </div>
  )
}
export const ComingHidden = () => <Coming shown={false} />
