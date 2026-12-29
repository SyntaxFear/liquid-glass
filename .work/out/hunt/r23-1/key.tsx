import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
export const Kb = () => <div><GlassVirtualKeyboard /><GlassNumberKeypad aria-label="n" /><GlassCalculator /></div>
