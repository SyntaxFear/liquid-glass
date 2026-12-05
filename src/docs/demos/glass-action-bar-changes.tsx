import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

const SETTINGS = [
  { id: 'arrivals', name: 'Arrivals', about: 'When somebody lands or checks in' },
  { id: 'costs', name: 'Costs', about: 'When a payment is added or split' },
  { id: 'plans', name: 'Plans', about: 'When a day of the trip changes' },
  { id: 'digest', name: 'Weekly letter', about: 'Everything at once, on Sunday evening' },
]
const SAVED = { arrivals: true, costs: true, plans: false, digest: false } as Record<string, boolean>

// Turn something on or off: the bar counts what is not saved yet, in your words (`selectedLabel`), and
// it has no cross, because these are kept or put back, not let go. Turn it back and the bar goes.
export default function Demo() {
  const [saved, setSaved] = useState(SAVED)
  const [now, setNow] = useState<typeof SAVED>({ ...SAVED, plans: true })
  const changed = SETTINGS.filter(({ id }) => now[id] !== saved[id]).length
  return (
    <div className="flex min-h-96 w-full max-w-md flex-col">
      <GlassPanel>
        {SETTINGS.map(({ id, name, about }) => (
          <GlassField key={id} orientation="horizontal" name={id} className="border-b border-current/15 px-5 py-3 last:border-0">
            <GlassFieldLabel>{name}</GlassFieldLabel>
            <GlassFieldHint>{about}</GlassFieldHint>
            <Switch label="" checked={now[id]} onChange={(on) => setNow({ ...now, [id]: on })} />
          </GlassField>
        ))}
      </GlassPanel>
      <GlassActionBar count={changed} selectedLabel={(n) => (n === 1 ? '1 change' : `${n} changes`)} size="md">
        <GlassToolbarButton label="Put back" onSelect={() => setNow(saved)} />
        <GlassToolbarButton priority={1} label="Save" onSelect={() => setSaved(now)} />
      </GlassActionBar>
    </div>
  )
}
