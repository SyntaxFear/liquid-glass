import { HugeiconsIcon } from '@hugeicons/react'
import { PencilEdit02Icon } from '@hugeicons/core-free-icons'

import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const mail = [
  ['Ibrahim Sesay', 'The boat is ready', 'New rope, new lamp, and she no longer leaks.'],
  ['Mei Tanaka', 'Photos from Sunday', 'Two hundred of them. Take the ones you like.'],
  ['Library', 'Your book is due', 'Bring it back by Friday, or renew it once more.'],
  ['Oskar Lind', 'Keys', 'They were in the other coat.'],
  ['Farah Haddad', 'Menu for the 14th', 'Lentils first, then the fish. Is anyone allergic?'],
  ['Town hall', 'Water off on Tuesday', 'From nine to noon, the whole street.'],
  ['Joaquín Ruiz', 'Rope', 'Sixty metres will do, the thin one.'],
  ['Amara Obi', 'Tickets', 'I have all five. Meet at the east gate.'],
  ['Lucía Prado', 'Re: Kitchen', 'The green one, then. I will call the painter.'],
]

// Scroll the list down: the word folds away and leaves the button round. Scroll up a little, and it
// is back. It is blue here (`material="tinted"`, and its colour in `buttonClassName`).
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm overflow-clip">
      <ul tabIndex={0} aria-label="Inbox" className={`h-[24rem] overflow-y-auto overscroll-contain py-2 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${NO_BARS}`}>
        {mail.map(([from, subject, text]) => (
          <li key={from} className="px-5 py-3 text-sm leading-5">
            <span className="block text-base leading-6 font-semibold">{from}</span>
            <span className="block">{subject}</span>
            <span className="block truncate opacity-70">{text}</span>
          </li>
        ))}
      </ul>
      <GlassScrollBar />
      <GlassFloatingActionButton extended label="Write" icon={<HugeiconsIcon icon={PencilEdit02Icon} />} className="absolute" material="tinted" buttonClassName="bg-[#0088ff] text-white dark:bg-[#0091ff]" />
    </GlassPanel>
  )
}
