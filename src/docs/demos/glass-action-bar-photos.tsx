import { HugeiconsIcon } from '@hugeicons/react'
import { Copy01Icon, Delete02Icon, FavouriteIcon, FolderAddIcon, Share08Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { FOCUS, Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const PHOTOS = [
  { name: 'Harbour', sky: '#8ecdf0', land: '#1d5f8a' },
  { name: 'Dunes', sky: '#ffd9a0', land: '#d9803a' },
  { name: 'Vineyard', sky: '#cfe8b5', land: '#4d7a37' },
  { name: 'Evening', sky: '#f6a58a', land: '#5a3557' },
  { name: 'Lagoon', sky: '#b7ecdf', land: '#12846f' },
  { name: 'Snow', sky: '#dfe6ee', land: '#8b9db3' },
  { name: 'Quarry', sky: '#f3d3c2', land: '#a14a34' },
  { name: 'Night', sky: '#27324f', land: '#0f1626' },
  { name: 'Meadow', sky: '#c9efff', land: '#5fa84a' },
]

// Press a few pictures. The bar is glass, so they show through as they go by under it. Sharing is the
// last to fold (`priority`): on a phone the rest is behind the three dots, each with its word. Two of
// the actions are off while more than one picture is chosen.
export default function Demo() {
  const [chosen, setChosen] = useState<string[]>(['Dunes'])
  const many = chosen.length > 1
  // A page, which goes by under the bar
  return (
    <>
      <div className={`h-96 w-full max-w-xl overflow-y-auto rounded-[20px] border border-black/10 bg-white p-3 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`}>
        <div role="group" aria-label="Pictures" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {PHOTOS.map(({ name, sky, land }) => {
            const on = chosen.includes(name)
            // A picture that is pressed, and no button on it. Chosen, it has its edge inside: the ring outside is the keyboard's
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                aria-label={name}
                onClick={() => setChosen(on ? chosen.filter((one) => one !== name) : [...chosen, name])}
                className={`relative flex aspect-[4/3] cursor-pointer items-end overflow-hidden rounded-2xl ${FOCUS} after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:inset-ring-[#0088ff] after:transition-shadow after:duration-150 aria-pressed:after:inset-ring-3`}
                style={{ background: sky }}
              >
                <span className="block h-2/5 w-full rounded-t-[100%]" style={{ background: land }} />
                <span className={`absolute end-2 top-2 grid size-6 place-items-center rounded-full bg-[#0088ff] text-white transition-opacity duration-150 ease-out ${on ? '' : 'opacity-0'}`}>
                  <Glyph name="check" className="size-3.5" />
                </span>
              </button>
            )
          })}
        </div>
        <GlassActionBar count={chosen.length} onClear={() => setChosen([])}>
          <GlassToolbarButton priority={2} label="Share" icon={<HugeiconsIcon icon={Share08Icon} />} />
          <GlassToolbarMenu priority={1} label="Add to an album" icon={<HugeiconsIcon icon={FolderAddIcon} />}>
            <GlassMenuItem>Georgia in May</GlassMenuItem>
            <GlassMenuItem>Favourites</GlassMenuItem>
            <GlassMenuItem>New album…</GlassMenuItem>
          </GlassToolbarMenu>
          <GlassToolbarGroup label="Picture">
            <GlassToolbarButton label="Use as the cover" icon={<HugeiconsIcon icon={FavouriteIcon} />} disabled={many} />
            <GlassToolbarButton label="Copy" icon={<HugeiconsIcon icon={Copy01Icon} />} disabled={many} />
            <GlassToolbarButton label="Delete" icon={<HugeiconsIcon icon={Delete02Icon} />} destructive onSelect={() => setChosen([])} />
          </GlassToolbarGroup>
        </GlassActionBar>
      </div>
      <GlassScrollBar />
    </>
  )
}
