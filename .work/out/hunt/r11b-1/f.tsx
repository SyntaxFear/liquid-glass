import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const T: any = { action: <GlassActionButton onAction={() => {}}>Pay</GlassActionButton>, sl: <RangeSlider label="v" /> }
export function One() { return <div className="flex h-dvh flex-col"><header className="h-12">App</header><main className="min-h-0 flex-1 overflow-y-auto"><div className="h-[2000px]" />{T[new URLSearchParams(location.search).get('at')!]}</main></div> }
