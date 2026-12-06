import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const mail = [
  { from: 'Lena Fischer', about: 'Two more beds', at: '09:12', text: ['There will be six of us now, not four. Is there room for two more beds in the big room, or shall we take the one next to it as well?', 'We land at 14:20 and need no transfer.', 'Lena'] },
  { from: 'Tariq Aziz', about: 'The invoice for May', at: '08:40', text: ['Could you send the invoice once more, with the name of the company on it? The address is the same.', 'Thank you, Tariq'] },
  { from: 'Mei Chen', about: 'A late breakfast', at: 'Yesterday', text: ['Our train is only in at ten. Would there still be something to eat at eleven?', 'Mei'] },
  { from: 'Mateo Rojas', about: 'Bicycles', at: 'Yesterday', text: ['Do you have bicycles, or is there somebody near the harbour who does?', 'Mateo'] },
  { from: 'Nino Beridze', about: 'The key', at: 'Monday', text: ['I found the key of room 1 in my coat. It is in the post.', 'Sorry, Nino'] },
]

// (On a phone the list has no room for the time beside the name.)
// Drag the line, or press Tab until it has the focus and use the arrow keys. The list stops at 160 px;
// go on past half of that and it snaps shut, and opens again on the way back. A double press puts the
// line back where it began. The whole lies on one GlassPanel; the list in it is a quiet fill on that.
export default function Demo() {
  const [about, setAbout] = useState<string | null>(mail[0].about)
  const letter = mail.find((one) => one.about === about) ?? mail[0]
  return (
    <GlassPanel className="h-80 w-full max-w-2xl text-sm leading-5">
      <GlassResizablePanels>
        <GlassResizablePanel defaultSize={40} minSize="160px" maxSize={60} collapsible>
          <GlassListbox
            aria-label="Mail"
            options={mail.map(({ from, about, at }) => ({ value: about, label: from, description: about, trailing: <span className="max-sm:hidden">{at}</span> }))}
            value={about}
            onValueChange={setAbout}
            className="h-full rounded-s-[20px]"
          />
        </GlassResizablePanel>
        <GlassResizableHandle label="Resize the list" />
        <GlassResizablePanel minSize={30}>
          <GlassScrollArea aria-label="Letter" className="h-full rounded-e-[20px]" contentClassName="px-5 py-4">
            <h3 className="text-[17px] leading-6 font-semibold">{letter.about}</h3>
            <p className="mt-0.5 opacity-70">{letter.from}</p>
            <div className="mt-4 flex max-w-prose flex-col gap-3">
              {letter.text.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </GlassScrollArea>
        </GlassResizablePanel>
      </GlassResizablePanels>
    </GlassPanel>
  )
}
