import { HugeiconsIcon } from '@hugeicons/react'
import { CircleIcon, GridIcon, PaintBoardIcon, RotateClockwiseIcon, SquareIcon, TriangleIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassMenuRadioGroup, GlassMenuRadioItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'

const COLOURS = { Coral: '#ff6b5e', Saffron: '#f5a524', Lagoon: '#12a594' }
const SHAPES = { circle: 'M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92z', square: 'M12 12h76v76H12z', triangle: 'M50 8 96 90H4z' }

// Down the side of a board, at `size="lg"`. One shape is always chosen (`deselectable={false}`), the
// colours are in a menu that opens beside the bar, and the grid is a tool that is on or off. The tools
// keep to one tab stop: the up and down arrows go along them.
export default function Demo() {
  const [shape, setShape] = useState<keyof typeof SHAPES>('circle')
  const [colour, setColour] = useState<keyof typeof COLOURS>('Coral')
  const [turn, setTurn] = useState(0)
  const [grid, setGrid] = useState(true)
  // A board, under the bar
  return (
    <div className="relative flex h-80 w-full max-w-lg items-center justify-center overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      {grid && (
        <div aria-hidden className="absolute -inset-px grid grid-cols-[repeat(auto-fill,32px)]">
          {Array.from({ length: 160 }, (_, i) => (
            <span key={i} className="size-8 border-e border-b border-black/8 dark:border-white/8" />
          ))}
        </div>
      )}
      <svg viewBox="0 0 100 100" role="img" aria-label={`${colour} ${shape}`} className="relative size-40 transition-[rotate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none" style={{ rotate: `${turn * 45}deg` }}>
        <path d={SHAPES[shape]} fill={COLOURS[colour]} />
      </svg>
      <GlassToolbar aria-label="Board" orientation="vertical" size="lg" className="absolute start-3 top-3 h-[calc(100%-1.5rem)] content-center">
        <GlassToolbarToggleGroup priority={1} label="Shape" deselectable={false} value={shape} onValueChange={(next) => next && setShape(next)}>
          <GlassToolbarToggle value="circle" label="Circle" icon={<HugeiconsIcon icon={CircleIcon} />} />
          <GlassToolbarToggle value="square" label="Square" icon={<HugeiconsIcon icon={SquareIcon} />} />
          <GlassToolbarToggle value="triangle" label="Triangle" icon={<HugeiconsIcon icon={TriangleIcon} />} />
        </GlassToolbarToggleGroup>
        <GlassToolbarGroup label="Board">
          <GlassToolbarMenu label="Colour" icon={<HugeiconsIcon icon={PaintBoardIcon} />}>
            <GlassMenuRadioGroup value={colour} onValueChange={(next) => setColour(next as keyof typeof COLOURS)}>
              {Object.entries(COLOURS).map(([name, hex]) => (
                <GlassMenuRadioItem key={name} value={name} closeOnSelect>
                  <span aria-hidden className="size-4 rounded-full" style={{ background: hex }} />
                  {name}
                </GlassMenuRadioItem>
              ))}
            </GlassMenuRadioGroup>
          </GlassToolbarMenu>
          <GlassToolbarButton label="Turn" icon={<HugeiconsIcon icon={RotateClockwiseIcon} />} shortcut="r" onSelect={() => setTurn(turn + 1)} />
          <GlassToolbarToggle label="Grid" icon={<HugeiconsIcon icon={GridIcon} />} pressed={grid} onPressedChange={setGrid} />
        </GlassToolbarGroup>
      </GlassToolbar>
    </div>
  )
}
