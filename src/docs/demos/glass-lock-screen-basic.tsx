import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'

/** A flat picture where you would have a photo. */
const bay = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1800" viewBox="0 0 100 200"><path fill="#f6b38b" d="M0 0h100v200H0z"/><path fill="#f9cba0" d="M0 60h100v60H0z"/><circle cx="70" cy="84" r="11" fill="#fff1c9"/><path fill="#b0607a" d="m0 112 20-22 14 12 18-20 22 26 12-10 14 14v24H0z"/><path fill="#2f6f8f" d="M0 122h100v78H0z"/><path fill="#3f86a6" d="M0 134h100v5H0zm0 20h100v5H0zm0 22h100v5H0z"/><path fill="#fdf6ea" d="M42 104v36h20c-2-16-9-30-20-36zm-3 8v28H27c1-12 5-22 12-28z"/><path fill="#c8402f" d="M22 143h44c-3 8-7 10-11 10H32c-5 0-8-4-10-10z"/></svg>')}`

// A phone on the page: slide it open, and lock it again. What lies under it is out of reach meanwhile.
export default function Demo() {
  const [locked, setLocked] = useState(true)
  return (
    <div className="relative grid h-[600px] w-full max-w-[300px] place-items-center overflow-clip rounded-[48px] bg-neutral-100 dark:bg-neutral-900">
      <GlassButton onClick={() => setLocked(true)}>Lock</GlassButton>
      <GlassLockScreen inline locked={locked} onLockedChange={setLocked} wallpaper={bay}>
        <GlassItemGroup>
          <GlassItem media={<GlassAvatar name="Ana Beridze" size="md" aria-hidden />} title="Ana Beridze" description="The jeep leaves at six" meta="2 min" />
          <GlassItem media={<GlassAvatar name="Harbour" size="md" shape="rounded" aria-hidden />} title="Harbour" description="The night boat is on time" meta="1 h" />
        </GlassItemGroup>
      </GlassLockScreen>
    </div>
  )
}
