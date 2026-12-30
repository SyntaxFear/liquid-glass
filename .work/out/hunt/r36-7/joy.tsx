import { useState } from 'react'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
const log = (...a: any[]) => void ((window as any).log = [...((window as any).log ?? []), a.join(':')])
const v = (n: string) => (p: any) => log(n, p.x, p.y)
export const Two = () => { const [on, set] = useState(true), [dis, setD] = useState(false), [items, setI] = useState(['L', 'R']); Object.assign(window as any, { set, setD, setI }); return <div className="flex gap-6 p-6">{on && items.map((i) => <GlassJoystick key={i} label={i === 'L' ? 'Move' : 'Look'} disabled={dis} onValueChange={v(i)} onHold={(p, s) => { (window as any)[i] = ((window as any)[i] ?? 0) + s }} />)}</div> }
export const Turned = () => <div className="flex flex-col gap-10 p-10"><div className="scale-50"><GlassJoystick aria-label="S" onValueChange={v('S')} /></div><div className="w-40 rotate-90"><GlassJoystick aria-label="T" onValueChange={v('T')} /></div><div className="cursor-pointer select-none text-right text-3xl italic opacity-80" onClick={() => log('card')}><GlassJoystick label="Turn the head" onValueChange={v('C')} /></div></div>
