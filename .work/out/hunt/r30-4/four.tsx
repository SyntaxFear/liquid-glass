import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...v: any[]) => void w.log.push(v)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const PLACES = [{ value: 'asia', label: 'Asia', children: [{ value: 'jp', label: 'Japan' }, { value: 'ge', label: 'Georgia' }] }, { value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }] }]
const C = (o: any) => <main className="p-4"><form onReset={() => say('reset')}><GlassCascader name="place" aria-label="Place" options={PLACES} defaultValue={['asia', 'jp']} search="Search" onValueChange={(n: any) => say('value', n?.join('/') ?? null)} {...o} /><GlassButton type="reset">Reset</GlassButton></form></main>
export const Casc = () => <C />
export const CascAny = () => <C anyLevel />
export const Sign = () => { const [e, set] = useState<string>(); return <main className="p-4"><GlassSignInButtons error={e} onSignIn={async (v) => { say('sign', v); set(undefined); await wait(200); if (v === 'a') return set('Blocked'); if (v === 'b') throw new Error('x') }}><GlassSignInButton value="a">Aa</GlassSignInButton><GlassSignInButton value="b">Bb</GlassSignInButton><GlassSignInButton value="c">Cc</GlassSignInButton></GlassSignInButtons></main> }
export const Code = () => <main className="p-4"><div style={{ height: 500 }} /><GlassCodeEditor aria-label="Code" rows={5} defaultValue={Array.from({ length: 40 }, (_, i) => 'line' + i).join('\n')} /><div style={{ height: 1500 }} /></main>
export const Feed = () => { const now = Date.now(); const [n, set] = useState(4); return <main className="p-4"><GlassButton onClick={() => set(n + 1)}>new</GlassButton><GlassActivityFeed hold groupByDay={false} items={Array.from({ length: n }, (_, i) => ({ id: `${n - i}`, people: [{ name: 'P' + (n - i) }], action: 'did', time: now - i * 6e5 }))} /></main> }
const tile = ({ x, y }: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path fill="${(x + y) % 2 ? '#dfe9dc' : '#cfe0ea'}" d="M0 0h256v256H0z"/></svg>`)}`
export const Mapp = () => { const [wide, set] = useState(false); return <main className="p-4"><GlassButton onClick={() => set(!wide)}>wide</GlassButton><div style={{ width: wide ? 800 : 400 }}><GlassMap aria-label="Shops" className="h-72" tiles={tile} onValueCommit={(v) => say('rest', +v.zoom.toFixed(2), +v.lat.toFixed(3))} places={[{ id: 'a', lat: 41.7, lng: 44.8, label: 'Dry' }, { id: 'b', lat: 41.72, lng: 44.75, label: 'Vake' }]} /></div></main> }
