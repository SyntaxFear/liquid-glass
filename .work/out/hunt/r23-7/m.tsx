import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = (typeof window === 'undefined' ? {} : window) as any
export const M = () => <GlassMenu><GlassMenuTrigger asChild><GlassButton>Open</GlassButton></GlassMenuTrigger><GlassMenuContent>{['a','b'].map((x)=><GlassMenuItem key={x} onSelect={() => { (w.sel ??= []).push(x) }}>{x}</GlassMenuItem>)}</GlassMenuContent></GlassMenu>
