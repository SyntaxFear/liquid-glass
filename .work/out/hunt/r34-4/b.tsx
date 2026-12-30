import { useEffect, useRef, useState } from 'react'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
const w = () => window as any
const useDrive = (first: any = {}) => { const [o, set] = useState<any>(first); useEffect(() => { w().told ??= []; w().use = (n: any) => set(n) }, []); return o }
const tell = (name: string) => (...a: any[]) => { (w().told ??= []).push([name, ...a.map((x) => (x instanceof Error ? x.message : x && typeof x === 'object' ? '{}' : x))]) }
export const Lang = () => { const o = useDrive(); return <GlassLanguageSwitcher id="x" languages={['en', 'de', 'ka', 'pt-BR']} onValueChange={tell('v')} onOpenChange={tell('open')} {...o} /> }
export const Zones = () => <div className="flex flex-wrap gap-6"><GlassFlipClock id="a" at="2026-10-16T09:00Z" timeZone="Asia/Tokyo" label="Tokyo" /><GlassFlipClock id="b" at="2026-10-16T09:00Z" timeZone="Asia/Tokyo" hour12={false} seconds size="sm" /><GlassFlipClock id="c" at="2026-10-16T09:00Z" timeZone="UTC" locale="de" size="lg" /><GlassFlipClock id="d" at="nonsense" emptyLabel="Keine Zeit" /></div>
export const Grow = () => <div className="w-96"><GlassFlipClock id="g" className="w-full" at="2026-10-16T09:00Z" timeZone="UTC" aria-label="Local time" /></div>
export const Dl = () => { const o = useDrive(); const [k] = useState({}); void k; return <GlassDownloadButton id="x" href="/files/map.pdf" onDownloaded={tell('there')} onDownloadError={tell('error')} {...o} /> }
export const DlOwn = () => { const o = useDrive(); return <GlassDownloadButton id="x" onDownload={async ({ signal, progress }) => { w().sig = signal; progress(0.42); await new Promise((r) => (w().go = r)); return w().give?.() }} onDownloaded={tell('there')} onDownloadError={tell('error')} {...o} /> }
export const DlSizes = () => <div className="flex gap-2">{(['sm', 'md', 'lg'] as const).flatMap((size) => (['glass', 'soft'] as const).map((variant) => <GlassDownloadButton key={size + variant} data-k={size + variant} size={size} variant={variant} href="/a" icon={<svg data-mine="" width="16" height="16" />} iconOnly={size === 'sm'} />))}</div>
const ws = [{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'home', name: 'Personal', detail: 'Just you', color: 'rgb(10, 80, 20)' }, { value: 'off', name: 'Off', disabled: true }]
export const Ws = () => { const o = useDrive(); return <GlassWorkspaceSwitcher id="x" workspaces={ws} onValueChange={(v) => { tell('v')(v); return w().way?.() }} onAdd={tell('add')} {...o}><GlassMenuItem onSelect={tell('item')}>Manage</GlassMenuItem></GlassWorkspaceSwitcher> }
export const WsMine = () => { const [v, s] = useState<string | null>('harbour'); useEffect(() => void (w().set = s), []); return <GlassWorkspaceSwitcher id="x" workspaces={ws} value={v} onValueChange={async (n) => { await new Promise((r, f) => { w().ok = r; w().no = f }); s(n) }} /> }
export const Country = () => { const o = useDrive(); return <form onSubmit={(e) => { e.preventDefault(); w().sent = [...new FormData(e.currentTarget)] }}><GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker suggested={['GE', 'TR']} onValueChange={tell('v')} {...o} /></GlassField><button>Send</button></form> }
export const Been = () => { const c = useCountryOptions({ countries: ['FR', 'DE', 'GE'], suggested: ['GE'], suggestedLabel: 'Near', allLabel: 'Rest' }); return <GlassMultiSelect aria-label="Been" options={c.options} filter={c.filter} defaultValue={['FR']} /> }
const highs = [100, 60, 160, 40, 90, 200, 30]
export const Mason = () => { const o = useDrive(); const [n, set] = useState(highs); const r = useRef<HTMLDivElement>(null); useEffect(() => { w().set = set; w().el = r.current }); return <GlassMasonryGrid id="x" ref={r} role="list" {...o}>{n.map((h, i) => <div role="listitem" key={i} tabIndex={0} style={{ height: h }}>{i}</div>)}</GlassMasonryGrid> }
export const Late = () => <GlassMasonryGrid id="x" columnWidth={150}>{[1, 2, 3, 4].map((i) => <img key={i} alt="" src={`/late${i}.svg`} className="w-full" />)}</GlassMasonryGrid>
