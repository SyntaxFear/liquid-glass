import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
const w=window as any
export const S=()=><div className="flex flex-wrap items-center gap-3 p-4">{(['glass','soft'] as const).map(v=><GlassHoldButton key={v} variant={v} data-b={v} resetAfter={300} duration={200} onConfirm={()=>new Promise(r=>setTimeout(r,200))}>Hold to empty</GlassHoldButton>)}<GlassHoldButton data-b="bad" duration={200} errorLabel="Did not work" onConfirm={async()=>{await new Promise(r=>setTimeout(r,200));throw new Error('x')}}>Hold to empty</GlassHoldButton></div>
