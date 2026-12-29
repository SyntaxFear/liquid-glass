import { useEffect, useState } from 'react'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5"><path d="M4 12h16M12 4v16" /></svg>
const first = Array.from({ length: 5 }, (_, i) => ({ id: 'n' + i, title: 'News ' + i, description: 'About ' + i, time: 1.79e12 - i * 9e5 }))
// Asked for again four times a second: a new list, new objects, the same news.
export const Poll = () => { const [n, s] = useState<any[]>(first); useEffect(() => { const t = setInterval(() => s((x) => x.map((o) => ({ ...o }))), 250); return () => clearInterval(t) }, []); return <div><GlassNotificationCenter items={n} onItemsChange={(x) => s(x as any)} /><output data-out="">{n.map((o) => o.id + (o.read ? 'r' : '')).join()}</output></div> }
// Lights of the house: each change goes out and comes back 150 ms later; the master moves all.
export const House = () => { const [v, s] = useState([40, 60, 80]), [log, l] = useState<string[]>([]); return <div><GlassControlCenter aria-label="House"><GlassControlSlider label="All" icon={<I />} value={Math.round(v.reduce((a, b) => a + b) / 3)} onValueChange={(x) => s([x, x, x])} />{v.map((x, i) => <GlassControlSlider key={i} label={'Lamp ' + i} icon={<I />} value={x} onValueChange={(y) => s((o) => o.map((z, j) => (j === i ? y : z)))} onValueCommit={(y) => l((o) => [...o, i + ':' + y])} />)}<GlassControlToggle columns={2} label="Mute" icon={<I />} pressed={!v.some(Boolean)} onPressedChange={(on) => s(on ? [0, 0, 0] : [40, 60, 80])} /></GlassControlCenter><output data-out="">{v.join()} {log.join(' ')}</output></div> }
export const Shop = () => { const [k, s] = useState(false), [n, c] = useState(0); return <div><GlassButton onClick={() => { s(true) }}>Lock</GlassButton><GlassButton onClick={() => c(n + 1)}>{'Count ' + n}</GlassButton><GlassLockScreen locked={k} onLockedChange={s} check={(x) => x === '123456'} codeLength={6} /></div> }
export const Still = () => { const [n, s] = useState<any[]>(first); return <div><GlassNotificationCenter items={n} onItemsChange={(x) => s(x as any)} /><output data-out="">{n.map((o) => o.id + (o.read ? 'r' : '')).join()}</output></div> }
