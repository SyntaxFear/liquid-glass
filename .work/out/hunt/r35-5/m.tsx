import { useState, type ReactNode } from 'react'
import { P } from './parts'
const long = 'The harbour lies open to the west and the boats come in with the last light, one after another, while somebody on the quay counts them aloud and writes the number down in a small book. '.repeat(3)
const T = (c: string) => (x: ReactNode) => <div data-l="" className={c}>{x}</div>
export const L: Record<string, (x: ReactNode) => ReactNode> = {
  base: T(''),
  col: (x) => <div data-l="" className="flex h-72 flex-col gap-4 overflow-y-auto">{x}{Array.from({ length: 4 }, (_, i) => <p key={i} data-t="" className="shrink-0">{long}</p>)}</div>,
  colshrink: (x) => <div data-l="" className="flex h-72 flex-col gap-4 overflow-y-auto">{x}<div className="min-h-[900px]" data-t="">after</div></div>,
  row: (x) => <div data-l="" className="flex items-start gap-4">{x}<p data-t="">{long}</p></div>,
  between: (x) => <div data-l="" className="flex justify-between">{x}<span data-t="">Remove it</span></div>,
  grid2: (x) => <div data-l="" className="grid grid-cols-2 gap-4">{x}<p data-t="">{long}</p></div>,
  gridfr: (x) => <div data-l="" className="grid grid-cols-[1fr_auto] gap-4">{x}<span data-t="">Remove</span></div>,
  gridauto: (x) => <div data-l="" className="grid grid-cols-[auto_1fr] gap-4">{x}<p data-t="">{long}</p></div>,
  cell: (x) => <table className="w-full"><tbody><tr><td data-l="" className="p-3">{x}</td><td data-t="">{long.slice(0, 90)}</td></tr></tbody></table>,
  columns: (x) => <div data-l="" className="columns-2 gap-4">{x}<p data-t="">{long}</p></div>,
  sticky: (x) => <div className="h-[500px] overflow-y-auto"><div data-l="" className="sticky top-0">{x}</div><div className="h-[1500px]" data-t="" /></div>,
  center: T('text-center'), xs: T('text-xs'), tight: T('leading-none'), upper: T('uppercase'), nowrap: T('whitespace-nowrap'), bold: T('font-bold'), itemscenter: T('flex flex-col items-center'), track: T('tracking-widest'),
}
export function Lay() {
  const [s, set] = useState<any>(null)
  ;(window as any).show = set
  if (!s) return <p>none</p>
  const c = <div className="contents" key={s.c + s.l}>{L[s.l](P[s.c]())}</div>
  return <div hidden={s.hidden}>{c}</div>
}
