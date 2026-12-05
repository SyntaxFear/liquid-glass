import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMarker, GlassMarkerAction } from '@/components/liquid-glass/glass-marker'
import { GlassMessage } from '@/components/liquid-glass/glass-message'

const lena = { name: 'Lena Fischer', avatar: <GlassAvatar name="Lena Fischer" aria-hidden /> }

// Three things that nobody said: a day, somebody who came, and where the unread ones begin. The first has
// lines on both sides, the second is words alone with something to press, the third is in a colour.
export default function Demo() {
  return (
    <div className="w-full max-w-md">
      <GlassMessage {...lena} time="21:12">
        The room by the harbour is free again
      </GlassMessage>
      <GlassMarker>Today</GlassMarker>
      <GlassMessage from="me" time="8:05" status="read">
        Take it, please.
      </GlassMessage>
      <GlassMarker variant="plain" action={<GlassMarkerAction>Say hello</GlassMarkerAction>}>
        Aylin joined the trip
      </GlassMarker>
      <GlassMarker tone="blue">2 new messages</GlassMarker>
      <GlassMessage {...lena}>It is ours until Sunday.</GlassMessage>
      <GlassMessage {...lena} time="8:20">
        Breakfast is in it
      </GlassMessage>
    </div>
  )
}
