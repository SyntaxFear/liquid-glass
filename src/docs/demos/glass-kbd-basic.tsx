import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const shortcuts = [
  { does: 'Search the trip', keys: 'mod+k' },
  { does: 'Add a stop', keys: 'shift+a' },
  { does: 'Undo', keys: 'mod+z' },
  { does: 'Mark as visited', keys: 'enter' },
  { does: 'The day before', keys: 'left' },
]

// Hold one of the keys on your own keyboard: its cap goes down with it. On a Mac these are ⌘ and ⇧,
// elsewhere Ctrl and Shift, right from the first paint. (`listen` only shows the keys; the
// shortcuts themselves are yours to bind.)
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-72 px-4 text-sm">
      <ul>
        {shortcuts.map(({ does, keys }) => (
          <li key={keys} className="flex h-11 items-center justify-between border-b border-current/15 last:border-0">
            {does}
            <GlassKbd keys={keys} listen />
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
