import { useState } from 'react'
import { all, acts, json, people, skills, song, photos, days } from './kit'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (x: unknown) => { (w().said ??= []).push(x) }
/** Any part, whose props are changed from outside: `window.set({ … })`. */
function make(k: string, more: any = {}, box = 'w-80') { return () => { const [p, set] = useState<any>({ ...all[k][1], ...more }); w().set = (o: any) => set((was: any) => ({ ...was, ...o })); const C = all[k][0]; return <div className={box}><C {...p}>{p.children ?? all[k][2]}</C><button data-after="">after</button></div> } }
const many = Array.from({ length: 60 }, (_, i) => ({ id: i }))
export const Json = make('json', { data: many, search: 'Search', defaultExpanded: 0, className: 'h-64' })
export const Apps = make('apps', { apps: Array.from({ length: 7 }, (_, i) => ({ value: 'v' + i, label: 'App ' + i })), value: undefined, defaultValue: 'v6', onValueChange: log })
export const Radial = make('radial', {}, 'grid h-96 w-96 place-items-center')
export const Wheel = () => { const [p, set] = useState<any>({ options: Array.from({ length: 20 }, (_, i) => 'Row ' + i), onValueChange: log }); w().set = (o: any) => set((x: any) => ({ ...x, ...o })); const [C] = all.wheel; return <form className="w-80"><C aria-label="Row" name="row" {...p} /></form> }
export const Talk = () => { const [list, set] = useState<any[]>(people.map((x) => ({ ...x, mine: true }))); w().put = set
  const drop = (l: any[], id: string): any[] => l.filter((x) => x.id !== id).map((x) => ({ ...x, replies: drop(x.replies ?? [], id) }))
  const [C] = all.talk; return <div className="w-96"><C comments={list} onSend={(t: string, to: any) => { log(['send', t, to?.id]); if (!to) set((l) => [...l, { id: 'n' + l.length, author: 'Me', body: t, mine: true }]) }} onLike={(c: any, liked: boolean) => { log(['like', c.id, liked]); set((l) => l.map((x) => (x.id === c.id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x))) }} onEdit={(c: any, t: string) => { log(['edit', c.id, t]); set((l) => l.map((x) => (x.id === c.id ? { ...x, body: t } : x))) }} onRemove={(c: any) => set((l) => drop(l, c.id))} /></div> }
export const Radar = make('radar', { onActiveChange: log }, 'w-96')
export const Land = make('land', { onValueChange: log, suggested: ['GE', 'FR'] })
export const Heat = make('heat', { onActiveChange: (c: any) => log(c && `${c.row},${c.column}`) }, 'w-96')
export const Days = make('heatd', { onActiveChange: log }, 'w-72')
export const View = make('view', { onValueChange: log, onValueCommit: (v: number) => log('left ' + v) }, 'w-72')
export const List = make('list', { tracks: Array.from({ length: 9 }, (_, i) => song('n' + i, 20, i)), onValueChange: log })
export const User = make('user', {}, 'ps-60')
export const Weather = make('weather')
export const Flip = make('flips', { at: Date.UTC(2026, 11, 31, 23, 59, 58), timeZone: 'UTC', hour12: false, size: 'md' })
if (typeof window !== 'undefined') Object.assign(w(), { few: photos.slice(0, 5), tracks: Array.from({ length: 9 }, (_, i) => song('n' + i, 20, i)) })
void [json, skills, photos, days, acts]
