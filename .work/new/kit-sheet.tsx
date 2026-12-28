// A long list of buttons in a sheet: some are cut by the edge of what scrolls.
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'

const Long = ({ side }: { side: 'right' | 'bottom' }) => {
  const [last, setLast] = useState('')
  return (
    <GlassSheet defaultOpen side={side}>
      <GlassSheetContent className={side === 'bottom' ? 'h-96' : ''} onPointerDownCapture={() => (document.title = 'told')}>
        <GlassSheetTitle>Songs</GlassSheetTitle>
        <output>{last}</output>
        <GlassSheetBody>
          <div className="flex flex-col gap-3">
            {Array.from({ length: 30 }, (_, i) => (
              <GlassButton key={i} onClick={() => setLast(`song ${i}`)}>{`Song ${i}`}</GlassButton>
            ))}
            <GlassInput aria-label="Name" />
          </div>
        </GlassSheetBody>
      </GlassSheetContent>
    </GlassSheet>
  )
}
export const Right = () => <Long side="right" />
export const Bottom = () => <Long side="bottom" />
