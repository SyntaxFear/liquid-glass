import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#33506b"/><circle cx="470" cy="110" r="52" fill="#d9a441"/><path d="M0 300 140 170 240 260 380 130 520 270 640 200V420H0Z" fill="#1f3a2d"/></svg>')}`
const Row = ({ c }: any) => { const [t, setT] = useState('a'); return <div className={`flex flex-col gap-3 p-4 text-white ${c}`}><p>{c}</p><div className="flex flex-wrap items-center gap-3"><GlassButton>Read on</GlassButton><GlassTabs aria-label="t" value={t} onValueChange={setT} options={[{ value: 'a', label: 'North' }, { value: 'b', label: 'South' }]} /><GlassInput aria-label="m" placeholder="you@post.com" className="w-44" /></div><div className="grid grid-cols-2 gap-3"><GlassCard className="p-3">A card, plain words</GlassCard></div></div> }
export const SCENES = { s: () => <div className="bg-white text-neutral-900"><section className="grid grid-cols-2" style={{ backgroundImage: `url("${pic}")`, backgroundSize: 'cover' }}>{['bg-black/30', 'bg-black/40', 'bg-black/50', 'bg-white/40 text-neutral-900!'].map((c) => <Row key={c} c={c} />)}</section><section className="grid grid-cols-2 bg-white"><Row c="bg-black/5 text-neutral-900!" /><Row c="bg-blue-500/10 text-neutral-900!" /></section></div> }
