import { HugeiconsIcon } from '@hugeicons/react'
import { Camera01Icon, Location01Icon, Note01Icon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const plan = [
  { time: '07:40', what: 'Ferry to Naxos', where: 'Pier 7, seats 14 and 15' },
  { time: '11:15', what: 'Keys from Eleni', where: 'Blue door, behind the bakery' },
  { time: '13:00', what: 'Lunch at the harbour', where: 'Table for five, outside' },
  { time: '16:30', what: 'Walk to Portara', where: 'Forty minutes, take water' },
]

// Press the button: the actions bud off it as droplets, one after another, and each opens into its
// word where it comes to rest. The list behind can be used meanwhile; a press on it, or Escape, takes
// them back in. From the keyboard ↑ opens them too, and moves through them.
export default function Demo() {
  const [added, setAdded] = useState('')
  const add = (what: string) => () => setAdded(what)
  return (
    <GlassPanel className="h-[26rem] w-full max-w-sm overflow-clip">
      <div className="px-5 pt-5 pb-3">
        <h3 className="text-[17px] leading-6 font-semibold">Saturday</h3>
        <p className="text-sm opacity-70">{added ? `${added} added` : 'Four things planned'}</p>
      </div>
      <ul>
        {plan.map((item) => (
          <li key={item.time} className="flex gap-4 px-5 py-3">
            <span className="w-11 shrink-0 text-sm leading-6 tabular-nums opacity-70">{item.time}</span>
            <span>
              <span className="block leading-6 font-medium">{item.what}</span>
              <span className="block text-sm opacity-70">{item.where}</span>
            </span>
          </li>
        ))}
      </ul>
      <GlassFloatingActionButton
        label="Add"
        className="absolute"
        material="tinted"
        buttonClassName="bg-[#0088ff] text-white dark:bg-[#0091ff]"
        actions={[
          { label: 'Photo', icon: <HugeiconsIcon icon={Camera01Icon} />, onSelect: add('Photo') },
          { label: 'Note', icon: <HugeiconsIcon icon={Note01Icon} />, onSelect: add('Note') },
          { label: 'Place', icon: <HugeiconsIcon icon={Location01Icon} />, onSelect: add('Place') },
          { label: 'Expense', icon: <HugeiconsIcon icon={Wallet01Icon} />, onSelect: add('Expense') },
        ]}
      />
    </GlassPanel>
  )
}
