import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

const people = [
  { name: 'Ana Beridze', does: 'Design', away: false },
  { name: 'Chidi Okafor', does: 'Design', away: false },
  { name: 'Farah Aziz', does: 'Design', away: true },
  { name: 'Ingrid Dahl', does: 'Engineering', away: false },
  { name: 'Kwame Mensah', does: 'Engineering', away: false },
  { name: 'Lucía Ortega', does: 'Engineering', away: false },
  { name: 'Mateo Silva', does: 'Engineering', away: false },
  { name: 'Mei Chen', does: 'Support', away: false },
  { name: 'Yuki Tanaka', does: 'Support', away: false },
].map(({ name, does, away }) => ({ value: name, label: name, group: does, disabled: away, trailing: away ? 'Away' : undefined, icon: <GlassAvatar name={name} size="xs" aria-hidden /> }))

// Write "an" in the first field, tick who is left, and press the arrow. Farah is away and stays where
// they are. The form asks for one at least: send it with nobody in the team, and it says so.
export default function Demo() {
  const [team, setTeam] = useState<string[]>([])
  return (
    <GlassForm className="max-w-xl" onSubmit={() => new Promise((done) => setTimeout(done, 800))}>
      <GlassField name="team">
        <GlassFieldLabel>Team for the spring release</GlassFieldLabel>
        <GlassTransferList options={people} value={team} onValueChange={setTeam} fromLabel="Everybody" toLabel="Team" filterable required size="sm" empty="Nobody yet" />
        <GlassFieldHint>They get a letter once you save.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Take one person at least.</GlassFieldError>
      </GlassField>
      <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="self-end">
        Save
      </GlassFormSubmit>
    </GlassForm>
  )
}
