import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const steps = [
  { id: 'Write', icon: <Glyph name="pencil" /> },
  { id: 'Read again', icon: <Glyph name="search" /> },
  { id: 'Print', icon: <Glyph name="file" /> },
  { id: 'Pictures', icon: <Glyph name="upload" /> },
  { id: 'Post', icon: <Glyph name="check" />, tone: 'green' as const },
]

// It runs in the direction of reading. Where that is too long for its place it scrolls sideways, and the
// arrow keys take it along.
export default function Demo() {
  return (
    <GlassFlowDiagram
      aria-label="How a letter goes out"
      orientation="horizontal"
      nodes={steps}
      data={[
        { from: 'Write', to: 'Read again' },
        { from: 'Pictures', to: 'Print' },
        { from: 'Read again', to: 'Write', label: 'A mistake' },
        { from: 'Read again', to: 'Print', label: 'Good' },
        { from: 'Print', to: 'Post' },
      ]}
    />
  )
}
