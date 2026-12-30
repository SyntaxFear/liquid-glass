import { useState } from 'react'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const q = (n: string) => `?d=app/Links&page=${n}`
const APPS = [{ value: 'mail', label: 'Mail', color: '#1e6ef4', href: q('mail') }, { value: 'docs', label: 'Docs', href: q('docs') }, { value: 'off', label: 'Off', href: q('off'), disabled: true }]
const HASH = [{ value: 'mail', label: 'Mail', href: '#mail' }, { value: 'docs', label: 'Docs', href: '#docs' }]
// As a developer writes it: the app this page belongs to, and real links.
export const Links = () => <main className="p-4"><GlassAppSwitcher apps={APPS} defaultValue="mail" /><p>Mail page</p></main>
export const Hash = () => <main className="p-4"><GlassAppSwitcher apps={HASH} defaultValue="mail" /></main>
export const Fixed = () => <main className="p-4"><GlassAppSwitcher apps={HASH} value="mail" /></main>
export const Slots = () => { const [n, set] = useState(0); const [v, setV] = useState<string | null>('a'); return <main className="p-4"><output>{n} {v}</output><GlassAppSwitcher apps={[{ value: 'a', label: 'Donaudampfschifffahrtsgesellschaft', icon: 0 as any }, { value: 'b', label: 'Bee', icon: null }, { value: 'c', label: '' , icon: '' }, { value: 'd', label: 'Dee' }]} value={v} onValueChange={(x) => { setV(x); set(n + 1) }}><GlassSoftButton asChild><a href="#all">All apps</a></GlassSoftButton></GlassAppSwitcher><GlassAppSwitcher label="None" apps={[]} empty={<a href="#get">Get apps</a>}>{''}</GlassAppSwitcher><GlassAppSwitcher label="Zero" apps={[]} empty="" icon={0 as any}>{0}</GlassAppSwitcher></main> }
