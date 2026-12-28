import { useState } from 'react'

import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'

// In a panel, a card or a dialog it is `md` and has no glass of its own. The card was refused: nothing
// was paid, and the first button is the way out of it. Press it, and it goes well.
export default function Demo() {
  const [paid, setPaid] = useState(false)
  return (
    <GlassPanel className="w-full max-w-sm p-2">
      <GlassResultPage
        size="md"
        level={3}
        kind={paid ? 'done' : 'error'}
        title={paid ? 'Paid' : 'Your card was refused'}
        details={
          <GlassDescriptionList variant="bare">
            <GlassDescriptionItem label="Amount">€ 412.00</GlassDescriptionItem>
            <GlassDescriptionItem label="Card">{paid ? 'Ending in 7003' : 'Ending in 4021'}</GlassDescriptionItem>
          </GlassDescriptionList>
        }
        actions={
          <>
            <GlassResultPageAction onClick={() => setPaid(!paid)}>{paid ? 'Start again' : 'Use another card'}</GlassResultPageAction>
            <GlassResultPageAction variant="quiet">Close</GlassResultPageAction>
          </>
        }
      >
        {paid ? 'The receipt is on its way to you.' : 'Nothing was paid. Your bank can say why.'}
      </GlassResultPage>
    </GlassPanel>
  )
}
