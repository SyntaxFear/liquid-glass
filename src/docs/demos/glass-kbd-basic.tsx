import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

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
    <ul className="flex w-full max-w-64 flex-col gap-3">
      {shortcuts.map(({ does, keys }) => (
        <li key={keys} className="flex items-center justify-between text-sm leading-6 text-neutral-900 dark:text-white">
          {does}
          <GlassKbd keys={keys} listen />
        </li>
      ))}
    </ul>
  )
}
