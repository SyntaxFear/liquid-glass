import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CircleIcon, Cursor02Icon, PencilEdit02Icon, SquareIcon, TextFontIcon } from '@hugeicons/core-free-icons'

import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'

const TOOLS = [
  { label: 'Select', icon: Cursor02Icon },
  { label: 'Draw', icon: PencilEdit02Icon },
  { label: 'Text', icon: TextFontIcon },
  { label: 'Square', icon: SquareIcon },
  { label: 'Circle', icon: CircleIcon },
]

// In a corner there is no room for a ring, so the tools come out in an arc, by themselves. The button
// shows the tool that is in use. The colours are plain shapes for the glass to bend.
export default function Demo() {
  const [tool, setTool] = useState(TOOLS[0])
  return (
    <div className="relative h-80 w-full max-w-md overflow-clip rounded-[28px] bg-[#dfe7f5] dark:bg-[#1b2436]">
      <div aria-hidden>
        <span className="absolute top-8 right-10 size-28 rounded-full bg-[#ff8a5c]" />
        <span className="absolute top-24 left-10 h-24 w-40 rounded-2xl bg-[#5b8cff]" />
        <span className="absolute right-20 bottom-8 h-20 w-32 rounded-2xl bg-[#3fbf8f]" />
        <span className="absolute bottom-24 left-32 size-16 rounded-full bg-[#ffd25c]" />
      </div>
      <p role="status" className="absolute top-5 left-6 text-sm font-semibold text-neutral-900 dark:text-white">
        {tool.label}
      </p>
      <GlassRadialMenu
        label={`Tools: ${tool.label}`}
        icon={<HugeiconsIcon icon={tool.icon} />}
        items={TOOLS.map((one) => ({ label: one.label, icon: <HugeiconsIcon icon={one.icon} />, onSelect: () => setTool(one) }))}
        className="absolute bottom-4 left-4"
      />
    </div>
  )
}
