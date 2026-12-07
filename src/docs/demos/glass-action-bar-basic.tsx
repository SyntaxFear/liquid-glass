import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Delete02Icon, FolderTransferIcon, Tag01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { CheckboxPlain } from '@/components/liquid-glass/controls/Checkbox'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbarButton, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const LETTERS = [
  { id: 'keys', from: 'Nino Kapanadze', about: 'The keys are in the shop downstairs' },
  { id: 'boat', from: 'Mateus Rocha', about: 'Boat on Saturday, if the wind is kind' },
  { id: 'proof', from: 'Aiko Tanaka', about: 'Second proof of the poster' },
  { id: 'bill', from: 'Lena Fischer', about: 'Your part of the dinner' },
  { id: 'fort', from: 'Amara Okafor', about: 'The fort opens at eight, not nine' },
  { id: 'chair', from: 'Joaquín Vidal', about: 'Is the green chair still for sale?' },
  { id: 'choir', from: 'Ingrid Dahl', about: 'Choir moved to Thursday' },
  { id: 'plums', from: 'Tariq Aziz', about: 'Sour plums, three jars' },
]

// Tick another letter and the bar counts it. Let them go with the cross or Escape, then tick one again:
// the bar comes up from under the edge. It floats over the rows while there are more below, and
// scrolled to the end it stands under the last one. On a phone what has no room is behind the dots.
export default function Demo() {
  const [letters, setLetters] = useState(LETTERS)
  const [chosen, setChosen] = useState(['boat', 'proof'])
  const remove = () => {
    setLetters(letters.length === chosen.length ? LETTERS : letters.filter((letter) => !chosen.includes(letter.id)))
    setChosen([])
  }
  // A page, which goes by under the bar
  return (
    <>
      <div className={`h-96 w-full max-w-lg overflow-y-auto overscroll-contain rounded-[20px] border border-black/10 bg-white pb-4 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white ${NO_BARS}`}>
        <ul aria-label="Letters">
          {letters.map(({ id, from, about }) => (
            <li key={id} className="border-b border-current/15 last:border-0">
              <label className="flex cursor-pointer items-center gap-4 px-5 py-3 transition-[background-color] duration-150 hover:bg-current/10 has-checked:bg-current/10">
                <CheckboxPlain checked={chosen.includes(id)} onChange={() => setChosen(chosen.includes(id) ? chosen.filter((one) => one !== id) : [...chosen, id])} />
                <span className="min-w-0">
                  <span className="block text-[15px] leading-5 font-medium text-neutral-900 dark:text-white">{from}</span>
                  <span className="block truncate text-sm text-neutral-600 dark:text-neutral-400">{about}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
        <GlassActionBar count={chosen.length} onClear={() => setChosen([])}>
          <GlassToolbarButton priority={1} label="Archive" icon={<HugeiconsIcon icon={ArchiveIcon} />} onSelect={remove} />
          <GlassToolbarMenu label="Move" icon={<HugeiconsIcon icon={FolderTransferIcon} />}>
            <GlassMenuItem onSelect={remove}>Travel</GlassMenuItem>
            <GlassMenuItem onSelect={remove}>Work</GlassMenuItem>
            <GlassMenuItem onSelect={remove}>Family</GlassMenuItem>
          </GlassToolbarMenu>
          <GlassToolbarButton label="Add a label" icon={<HugeiconsIcon icon={Tag01Icon} />} onSelect={() => setChosen([])} />
          <GlassToolbarButton label="Delete" icon={<HugeiconsIcon icon={Delete02Icon} />} destructive onSelect={remove} />
        </GlassActionBar>
      </div>
      <GlassScrollBar />
    </>
  )
}
