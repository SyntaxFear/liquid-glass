import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const sides = ['top', 'right', 'bottom', 'left'] as const

// Each side of a button. Longer words wrap at 16rem. Press one on a touch screen (`toggleable`).
export default function Demo() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-16 px-10 py-14">
      {sides.map((side) => (
        <GlassTooltip key={side} toggleable delay={200}>
          <GlassTooltipTrigger className="w-28 capitalize">{side}</GlassTooltipTrigger>
          <GlassTooltipContent side={side}>{side === 'bottom' ? 'Longer words take a second line, and stay as wide as they need.' : `On the ${side}`}</GlassTooltipContent>
        </GlassTooltip>
      ))}
    </div>
  )
}
