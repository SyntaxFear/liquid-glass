import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const P = () => decodeURIComponent(new URLSearchParams(location.search).get('d')!.split('/')[2] ?? '')
export const One = () => { const c = P(); const all: any = { card: <GlassCard className={c}>x</GlassCard>, panel: <GlassPanel className={c}>x</GlassPanel>, input: <GlassInput aria-label="a" className={c} />, area: <GlassTextarea aria-label="b" className={c} />, select: <GlassSelect aria-label="s" options={['a']} className={c} />, combo: <GlassCombobox aria-label="c" options={['a']} className={c} />, button: <GlassButton className={c}>Go</GlassButton> }; return <div style={{ padding: 16 }}>{Object.entries(all).map(([k, e]: any) => <div key={k} data-k={k} style={{ marginBottom: 12, position: 'relative' }}>{e}</div>)}</div> }
