import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const people = [
  { value: 'everyone', label: 'Everyone' },
  { value: 'admins', label: 'Admins' },
  { value: 'nobody', label: 'Nobody' },
]

// Rows of settings: the words at the start, the control at the end. A press on a label flips its
// switch or goes to its list. The rows lie on one GlassPanel, with a hairline between them.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-md px-5">
      <div className="divide-y divide-current/15">
        <GlassField orientation="horizontal" name="summary" className="py-4">
          <GlassFieldLabel>Weekly summary</GlassFieldLabel>
          <GlassFieldHint>Every Monday, at nine</GlassFieldHint>
          <Switch label="" checked />
        </GlassField>
        <GlassField orientation="horizontal" name="mentions" className="py-4">
          <GlassFieldLabel>Mentions</GlassFieldLabel>
          <GlassFieldHint>When someone writes your name</GlassFieldHint>
          <Switch label="" checked={false} />
        </GlassField>
        <GlassField orientation="horizontal" name="invite" className="py-4">
          <GlassFieldLabel>Who can invite</GlassFieldLabel>
          <GlassSelect label="Who can invite" options={people} defaultValue="admins" className="w-36!" />
        </GlassField>
        <GlassField orientation="horizontal" name="digest" disabled className="py-4">
          <GlassFieldLabel>Digest by post</GlassFieldLabel>
          <GlassFieldHint>Not where you live yet</GlassFieldHint>
          <Switch label="" checked={false} disabled />
        </GlassField>
      </div>
    </GlassPanel>
  )
}
