import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
export const Pad = () => <div className="grid gap-4">{['', 'p-0', 'p-2', 'p-4', 'p-6', 'p-8', 'px-3 py-2', 'px-8'].map((c) => <div key={c} data-c={c}><GlassCardStack aria-label="x" cardClassName={c} controls={false} className="h-28 w-72"><p>Card</p></GlassCardStack></div>)}</div>
