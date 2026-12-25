import { HugeiconsIcon } from '@hugeicons/react'
import { Notification03Icon, UserAdd01Icon, UserCheck01Icon } from '@hugeicons/core-free-icons'

import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'

// The three words are yours, and so are the icons and the tone it has before it is pressed.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassFollowButton tone="neutral" icon={<HugeiconsIcon icon={UserAdd01Icon} />} pressedIcon={<HugeiconsIcon icon={UserCheck01Icon} />} label="Connect" pressedLabel="Connected" undoLabel="Remove" />
      <GlassFollowButton tone="red" icon={<HugeiconsIcon icon={Notification03Icon} />} label="Subscribe" pressedLabel="Subscribed" undoLabel="Unsubscribe" />
      <GlassFollowButton tone="green" icon={null} label="Join" pressedLabel="Joined" undoLabel="Leave" defaultPressed />
    </div>
  )
}
