import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

export default function X() { return (<>
<GlassMasonryGrid>
  {letters.map((letter) => (
    <GlassPanel key={letter.id} className="p-5">{letter.text}</GlassPanel>
  ))}
</GlassMasonryGrid>

</>) }
