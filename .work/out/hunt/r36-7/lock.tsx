import { useState } from 'react'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { pic } from './parts'
const log = (...a: any[]) => void ((window as any).log = [...((window as any).log ?? []), a.join(':')])
const Phone = ({ n, c = '', code = false, ctl = true }: any) => { const [l, set] = useState(true), [on, show] = useState(true); (window as any)[n] = { set, show }; return <div id={n} className={`relative h-[480px] w-72 overflow-clip rounded-[40px] bg-white ${c}`}><GlassButton onClick={() => { log(n, 'lock'); set(true) }}>Lock {n}</GlassButton>{on && <GlassLockScreen inline {...(ctl ? { locked: l } : {})} onLockedChange={(x) => { log(n, x); set(x) }} wallpaper={pic()} labels={{ slide: 'Open ' + n }} check={code ? (x) => new Promise((r) => setTimeout(() => r(x === '1234'), 150)) : undefined}><GlassItemGroup><GlassItem title="Ana" description="The jeep leaves at six" onClick={() => log(n, 'item')} /></GlassItemGroup></GlassLockScreen>}</div> }
export const Two = () => <div className="flex gap-4 p-4 text-right text-3xl italic tracking-widest"><Phone n="p1" /><Phone n="p2" code /></div>
export const Small = () => <div className="flex gap-4"><Phone n="p1" c="scale-75" /><Phone n="p2" c="scale-50" /><Phone n="p3" c="[zoom:0.8]" /></div>
export const Page = () => { const [l, set] = useState(false); return <div className="p-8 text-right"><input aria-label="field" /><GlassButton onClick={() => set(true)}>Lock page</GlassButton><GlassLockScreen locked={l} onLockedChange={(x) => { log('page', x); set(x) }} check={(c) => c === '1234'}><p>News</p></GlassLockScreen></div> }
