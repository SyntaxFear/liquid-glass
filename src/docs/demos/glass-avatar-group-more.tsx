import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

const team = ['João Costa', 'Ivan Petrov', 'Amara Okafor', 'Zofia Nowak', 'Mei Chen', 'Kofi Mensah', 'Omar Haddad', 'Lena Fischer']
const places = ['North Coast', 'Old Town', 'River Camp']

// The number is a button: press it and everybody is shown. Under it, three places in the shape for
// what is not a person, on a colour: the notch is a hole, so nothing has to match the ground. The
// last row stays together (`spread={false}`); the names still come.
export default function Demo() {
  const [all, setAll] = useState(false)
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassAvatarGroup max={all ? undefined : 3} onMoreClick={() => setAll(true)} aria-label="Editors">
        {team.map((name, i) => (
          <GlassAvatar key={name} name={name} status={i < 2 ? 'online' : undefined} />
        ))}
      </GlassAvatarGroup>
      <div className="flex items-center gap-10 rounded-3xl bg-[#ffd60a] px-8 py-6">
        <GlassAvatarGroup size="lg" shape="rounded" aria-label="Places">
          {places.map((name) => (
            <GlassAvatar key={name} name={name} />
          ))}
        </GlassAvatarGroup>
        <GlassAvatarGroup size="sm" spread={false} aria-label="Drivers">
          {team.slice(3).map((name) => (
            <GlassAvatar key={name} name={name} />
          ))}
        </GlassAvatarGroup>
      </div>
    </div>
  )
}
