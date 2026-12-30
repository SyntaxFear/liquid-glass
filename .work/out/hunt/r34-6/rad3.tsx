import { useState } from 'react'
import { GlassRadialMenu, type GlassRadialMenuProps } from '@/components/liquid-glass/glass-radial-menu'
export { default as Basic } from '@/docs/demos/glass-radial-menu-basic'
export { default as Corner } from '@/docs/demos/glass-radial-menu-corner'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
const I = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="currentColor" /></svg>
const N = ['Photo', 'Note', 'Place', 'Song', 'Link', 'Date', 'Voice', 'Film', 'Poll', 'Quote', 'Table', 'Zebra', 'Graph', 'Map', 'Code', 'File', 'User', 'Xray', 'Yarn', 'Hat']
const items = (n: number, off = -1) => N.slice(0, n).map((label, i) => ({ label, icon: <I />, disabled: i === off, onSelect: () => say(label) }))
export const Usage = () => <div className="p-60"><GlassRadialMenu label="Add" items={[{ label: 'Photo', icon: <I />, onSelect: () => say('Photo') }, { label: 'Note', icon: <I />, onSelect: () => say('Note') }, { label: 'Place', icon: <I />, onSelect: () => say('Place') }]} /></div>
export const Any = () => {
  const [p, set] = useState<Partial<GlassRadialMenuProps> & { n?: number; off?: number; at?: string }>({}); w().setP = set
  const { n = 6, off, at, ...rest } = p
  return <div className="h-[1600px] pt-60"><div className={at ?? 'ps-96'}><GlassRadialMenu key={JSON.stringify(p)} label="Add" items={items(n, off)} onOpenChange={(o) => say('open', o)} {...rest} id="rm" data-mine="1" /></div></div>
}
export const Boxed = () => <div className="p-20"><div id="cut" className="relative h-72 w-72 overflow-hidden rounded-3xl bg-white/50"><GlassRadialMenu label="Tools" className="absolute right-4 bottom-4" items={items(5)} /></div></div>
// bg-[rgb(1,2,3)] text-white
