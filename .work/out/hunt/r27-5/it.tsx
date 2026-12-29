import { useState } from 'react'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
export const Rows = () => { const [a, set] = useState(['a', 'b', 'c', 'd']); const cut = (x: string) => set((l) => l.filter((y) => y !== x)); return <GlassItemGroup className="max-w-md">{a.map((x) => <GlassItem key={x} title={'Row ' + x} onClick={() => cut(x)} actions={<GlassSoftButton aria-label={'Del ' + x} onClick={() => cut(x)}>x</GlassSoftButton>} swipeActions={[{ label: 'Delete', removes: true, onSelect: () => cut(x) } as any]} />)}</GlassItemGroup> }
export const Glass = () => <div className="flex flex-wrap gap-4 p-4 bg-[linear-gradient(90deg,#f6b38b,#2f6f8f)]"><GlassFollowButton /><GlassFollowButton defaultPressed /><GlassFollowButton defaultPressed variant="soft" /><GlassTestimonial variant="glass" className="w-72" name="Ana Beridze" description="Runs a bakery" rating={4}>We were open again by noon.</GlassTestimonial><GlassSpotlightCard variant="glass" className="w-60 p-5">Card with a light</GlassSpotlightCard></div>
