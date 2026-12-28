import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'

const code = `import { useState } from 'react'

/** The boats that still leave today. */
export function Ferries({ pier = 2 }: { pier?: number }) {
  const [open, setOpen] = useState(false)
  const next = useNextFerry(pier, { every: 20 })

  if (!next) return <p>The last one has gone.</p>
  return <Departure at={next.time} open={open} />
}`

// Write in it. Enter keeps the indent, a bracket brings its other half, and the caret beside one marks both.
// Mark some lines and press Tab, or ⌘ or Ctrl with /. Alt and an arrow key move a line. Escape, then Tab, leaves.
export default function Demo() {
  return <GlassCodeEditor title="ferries.tsx" lang="tsx" defaultValue={code} className="max-w-2xl" />
}
