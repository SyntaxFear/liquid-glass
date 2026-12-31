import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
const say = (s: string) => ((window as any).said ??= []).push(s)
export const A = () => <div className="p-6"><GlassGradientPanel aria-label="G" defaultValue="linear-gradient(90deg, #ff2d55, #6155f5)" onValueChange={() => say('c')} onValueCommit={(v) => say('COMMIT ' + v)} /></div>
export const B = () => <div className="p-6 pt-40"><GlassColorPicker defaultOpen aria-label="C" defaultValue="#ff2d55" onValueChange={() => say('c')} onValueCommit={(v) => say('COMMIT ' + v)} /></div>
