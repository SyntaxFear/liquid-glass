import { useState } from 'react'
import { PARTS } from './parts'
const T = 'The road goes along the river until the bridge, and from there it climbs for an hour through the wood to a village where nobody asks what time it is.'
const PLACES: Record<string, (c: any) => any> = {
  base: (c) => <div data-c="">{c}</div>,
  col: (c) => <div data-scroller="" className="flex h-80 flex-col gap-4 overflow-y-auto"><p>{T}</p>{c}<p>{T}</p><p>{T}{T}{T}{T}{T}{T}</p></div>,
  row: (c) => <div className="flex items-start gap-4">{c}<p data-side="">{T}</p></div>,
  row2: (c) => <div className="flex items-start gap-4"><p data-side="">{T}</p>{c}</div>,
  between: (c) => <div className="flex justify-between gap-4"><span>Title</span>{c}</div>,
  grid2: (c) => <div className="grid grid-cols-2 gap-4">{c}<p>{T}</p></div>,
  g1a: (c) => <div className="grid grid-cols-[1fr_auto] gap-4">{c}<p>Aside</p></div>,
  ga1: (c) => <div className="grid grid-cols-[1fr_auto] gap-4"><p>{T}</p>{c}</div>,
  cell: (c) => <table className="w-full"><tbody><tr><td className="p-2">Name</td><td className="p-2">{c}</td></tr></tbody></table>,
  cols: (c) => <div className="columns-2 gap-4"><p>{T}</p>{c}<p>{T}</p></div>,
  sticky: (c) => <div className="h-[1200px]"><div className="sticky top-0">{c}</div></div>,
  center: (c) => <div className="flex flex-col items-center">{c}</div>,
  tc: (c) => <div className="text-center">{c}</div>,
  bold: (c) => <div className="font-bold">{c}</div>,
  low: (c) => <div className="text-xs leading-none">{c}</div>,
  up: (c) => <div className="uppercase whitespace-nowrap">{c}</div>,
  setting: (c) => <div className="flex items-center justify-between gap-4"><div data-side=""><b>Size</b><p>{T}</p></div>{c}</div>,
  inherit: (c) => <div className="text-center text-xs leading-none font-bold tracking-widest whitespace-nowrap uppercase">{c}</div>,
}
export function Lay() {
  const [s, use] = useState({ part: 'equalizer', place: 'base', hidden: false } as any)
  ;(window as any).use = use
  return <main className="p-4"><div key={s.part + s.place} id="x" style={s.hidden ? { display: 'none' } : undefined}>{PLACES[s.place]!(PARTS[s.part])}</div></main>
}
