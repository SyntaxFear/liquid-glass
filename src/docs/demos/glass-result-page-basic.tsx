import { useEffect, useState } from 'react'

import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'

// A trip has been booked, and the bank takes three seconds more to say yes. The drop on its ring becomes
// a check that draws itself, and the words come in with it.
export default function Demo() {
  const [paid, setPaid] = useState(false)
  useEffect(() => {
    if (paid) return
    const timer = setTimeout(() => setPaid(true), 3000)
    return () => clearTimeout(timer)
  }, [paid])
  return (
    <GlassResultPage
      kind={paid ? 'done' : 'pending'}
      level={3}
      title={paid ? 'You are going to Svaneti' : 'Waiting for your bank'}
      details={
        <GlassDescriptionList>
          <GlassDescriptionItem label="Booking" copy>
            SV-2041
          </GlassDescriptionItem>
          <GlassDescriptionItem label="Leaves">Friday 9 January, 07:40</GlassDescriptionItem>
          <GlassDescriptionItem label="Paid">{paid ? '€ 412.00' : null}</GlassDescriptionItem>
        </GlassDescriptionList>
      }
      actions={
        paid ? (
          <>
            <GlassResultPageAction>To my trips</GlassResultPageAction>
            <GlassResultPageAction variant="quiet" onClick={() => setPaid(false)}>
              Once more
            </GlassResultPageAction>
          </>
        ) : (
          <GlassResultPageAction variant="quiet" onClick={() => setPaid(true)}>
            Do not wait
          </GlassResultPageAction>
        )
      }
    >
      {paid ? 'The tickets are on their way to mina@example.com.' : 'This takes a few seconds. Leave the page open.'}
    </GlassResultPage>
  )
}
