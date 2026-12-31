import { useState } from 'react'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import A from '@/docs/demos/glass-icon-picker-basic'
import B from '@/docs/demos/glass-icon-picker-panel'
const w = globalThis as any; w.heard = []; const say = (k: string) => (...a: any[]) => { w.heard.push([k, a[0]]) }
const useProps = (first: any) => { const [p, set] = useState<any>(first); w.use = (n: any) => set((o: any) => ({ ...o, ...n })); return p }
const S = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const D = ['M4 12h16', 'M12 4v16', 'M4 4l16 16', 'M20 4L4 20', 'M4 4h16v16H4z', 'M12 4l8 16H4z', 'M12 4a8 8 0 1 0 .1 0', 'M4 8h16M4 16h16', 'M8 4v16M16 4v16', 'M4 12l8-8 8 8']
const N = ['sun', 'cloud-rain', 'ArrowLeftIcon', 'volume2', 'tree_palm', 'home', 'star', 'fish', 'key', 'bus']
export const ICONS = N.map((name, i) => ({ name, icon: <S d={D[i]} />, group: i < 3 ? 'Weather' : i < 7 ? 'Things' : 'Others', keywords: i === 0 ? ['day', 'bright'] : undefined, label: name === 'home' ? 'Zuhause' : undefined }))
w.sets = { all: ICONS, two: ICONS.slice(0, 2), none: [], plain: ICONS.map(({ group, ...o }) => o) }
w.fn = { groupIcons: { Weather: <b data-gi="">W</b> }, children: <i data-own="">?</i> }
const LA = { open: 'Symbol', search: 'Suche', kinds: 'Arten', hint: 'Tipp', empty: 'Nichts', clear: 'Weg', suggested: 'Oft', all: 'Alle', found: (n: number) => `${n} da` }
w.fn.labels = LA
const Form = ({ children }: any) => <form id="ff" onChange={(e) => say('formchange')((e.target as any).value)} onSubmit={(e) => { e.preventDefault(); say('sent')([...new FormData(e.currentTarget)]) }}>{children}<button>Send</button><button type="reset">Reset</button></form>
export function Pick() { const p = useProps({ icons: ICONS, side: 'bottom' }); return <div style={{ paddingTop: 380, paddingBottom: 500 }}><Form /><GlassIconPicker id="pp" form="ff" name="i" onValueChange={say('ch')} onOpenChange={say('open')} {...p} /><button id="other">Other</button></div> }
export function Own() { const p = useProps({ icons: ICONS, defaultOpen: true }); return <Form><GlassIconPicker asChild id="own" aria-label="Icon" name="i" onValueChange={say('ch')} onOpenChange={say('open')} {...p}><GlassButton>Mine</GlassButton></GlassIconPicker><button type="button" id="other">Other</button></Form> }
export function Panel() { const p = useProps({ icons: ICONS, defaultValue: 'sun' }); return <Form><GlassIconPanel id="pan" title="tt" name="i" onValueChange={say('ch')} {...p} /></Form> }
export const Looks = () => <div className="relative p-5"><div className="absolute left-0 top-10 size-72 rounded-full bg-[#ff9f0a]" /><div className="relative grid grid-cols-1 place-items-start gap-6 md:grid-cols-3">
  <div className="flex items-center gap-3">{(['hybrid', 'liquid', 'frosted'] as const).map((s, i) => <GlassIconPicker key={s} icons={ICONS} surface={s} size={(['sm', 'md', 'lg'] as const)[i]} defaultValue={i ? 'star' : null} />)}<GlassIconPicker icons={ICONS} disabled defaultValue="sun" /><GlassIconPicker icons={ICONS} size="lg" className="rounded-xl">?</GlassIconPicker></div>
  <GlassField><GlassFieldLabel>Symbol</GlassFieldLabel><GlassIconPicker icons={ICONS} defaultValue="fish" /></GlassField>
  <GlassIconPanel icons={ICONS} suggested={['bus', 'sun']} defaultValue="bus" groupIcons={w.fn.groupIcons} />
  <GlassIconPanel icons={ICONS} className="w-full rounded-2xl" defaultValue="key" required /><GlassIconPanel icons={ICONS} disabled /><GlassIconPanel icons={[]} labels={LA} /></div></div>
export const All = () => <div className="grid grid-cols-1 gap-8 overflow-x-clip p-5 lg:grid-cols-2">{[A, B].map((X, i) => <div key={i} className="grid min-w-0 grid-cols-1 place-items-center overflow-clip py-6"><X /></div>)}</div>
