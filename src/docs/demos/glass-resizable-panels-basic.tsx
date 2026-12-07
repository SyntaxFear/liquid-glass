import { useState } from 'react'

import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const mail = [
  { from: 'Lena Fischer', about: 'Two more beds', at: '09:12', text: ['There will be six of us now, not four. Is there room for two more beds in the big room, or shall we take the one next to it as well?', 'We land at 14:20 and need no transfer.', 'Lena'] },
  { from: 'Tariq Aziz', about: 'The invoice for May', at: '08:40', text: ['Could you send the invoice once more, with the name of the company on it? The address is the same.', 'Thank you, Tariq'] },
  { from: 'Mei Chen', about: 'A late breakfast', at: 'Yesterday', text: ['Our train is only in at ten. Would there still be something to eat at eleven?', 'Mei'] },
  { from: 'Mateo Rojas', about: 'Bicycles', at: 'Yesterday', text: ['Do you have bicycles, or is there somebody near the harbour who does?', 'Mateo'] },
  { from: 'Nino Beridze', about: 'The key', at: 'Monday', text: ['I found the key of room 1 in my coat. It is in the post.', 'Sorry, Nino'] },
]

// Drag the line, or press Tab until it has the focus and use the arrow keys. The list stops at 160 px;
// go on past half of that and it snaps shut, and opens again on the way back. A double press puts the
// line back where it began.
export default function Demo() {
  const [at, setAt] = useState(0)
  const letter = mail[at]
  return (
    <GlassResizablePanels className="h-80 max-w-2xl rounded-[20px] border border-black/10 bg-white text-sm leading-5 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <GlassResizablePanel defaultSize={40} minSize="160px" maxSize={60} collapsible className="rounded-s-[19px] bg-neutral-50 dark:bg-white/4">
        <GlassScrollArea aria-label="Mail" className="h-full" contentClassName="p-2">
          <ul>
            {mail.map(({ from, about, at: when }, i) => (
              <li key={about}>
                <button type="button" aria-current={i === at} onClick={() => setAt(i)} className="block w-full cursor-pointer rounded-xl px-3 py-2 text-start outline-none hover:bg-current/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] aria-current:bg-current/8">
                  <span className="flex gap-2">
                    <span className="min-w-0 flex-1 truncate font-medium">{from}</span>
                    <span className="text-[13px] text-neutral-600 dark:text-neutral-400">{when}</span>
                  </span>
                  <span className="block truncate text-neutral-600 dark:text-neutral-400">{about}</span>
                </button>
              </li>
            ))}
          </ul>
        </GlassScrollArea>
      </GlassResizablePanel>
      <GlassResizableHandle label="Resize the list" />
      <GlassResizablePanel minSize={30}>
        <GlassScrollArea aria-label="Letter" className="h-full rounded-e-[19px]" contentClassName="px-5 py-4">
          <h3 className="text-[17px] leading-6 font-semibold">{letter.about}</h3>
          <p className="mt-0.5 text-neutral-600 dark:text-neutral-400">{letter.from}</p>
          <div className="mt-4 flex max-w-prose flex-col gap-3">
            {letter.text.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </GlassScrollArea>
      </GlassResizablePanel>
    </GlassResizablePanels>
  )
}
