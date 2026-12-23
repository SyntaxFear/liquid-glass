import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'

// With `bare` a single key will do, as in a player or a game.
export default function Demo() {
  return (
    <div className="grid w-full max-w-72 gap-4">
      <GlassField>
        <GlassFieldLabel>Play and pause</GlassFieldLabel>
        <GlassShortcutRecorder bare defaultValue="space" className="w-full" />
      </GlassField>
      <GlassField>
        <GlassFieldLabel>Mute</GlassFieldLabel>
        <GlassShortcutRecorder bare defaultValue="m" className="w-full" />
      </GlassField>
    </div>
  )
}
