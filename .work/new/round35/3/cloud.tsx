import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const ws = [['quiet', 64], ['breakfast', 41], ['garden', 33], ['the view', 27], ['friendly', 25], ['apricot jam', 19], ['linen', 12], ['coffee', 12], ['istanbul', 9]].map(([label, value]) => ({ label: label as string, value: value as number }))
const X = ({ className }: { className?: string }) => <GlassWordCloud aria-label="W" data={ws} className={className} />
export const Upper = () => <div className="p-4"><X className="uppercase" /></div>
export const Wide = () => <div className="p-4 tracking-wide"><X /></div>
export const Wider = () => <div className="p-4 tracking-widest"><X /></div>
export const Tight = () => <div className="p-4 tracking-tight"><X /></div>
export const Cap = () => <div className="p-4 capitalize"><GlassCard className="p-4"><X /></GlassCard></div>
export const Section = () => <section className="p-4 text-sm font-bold tracking-wide uppercase"><h2>What guests wrote</h2><X /></section>
