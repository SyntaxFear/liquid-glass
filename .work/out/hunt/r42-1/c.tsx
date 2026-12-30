import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const C = ['', 'mx-auto', 'w-full max-w-md mx-auto', 'mx-4 md:mx-auto', 'w-full', 'mt-4 self-center']
export function All() { return <div>{['', 'flex', 'flex flex-col', 'grid'].map((g) => C.map((c) => <div key={g + c} data-cell={`${g}|${c}`} className={g}><GlassConfetti active={false} className={c}><GlassButton>Win</GlassButton></GlassConfetti></div>))}</div> }
