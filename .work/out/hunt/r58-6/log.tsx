'use client'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
const files = [{ name: 'kiln.log', size: 60, src: 'data:text/plain,02:14%20S2%20stopped%20by%20itself' }, { name: 'kiln.txt', size: 60, src: 'data:text/plain,02:14%20S2%20stopped%20by%20itself' }, new File(['from a disk'], 'server.log')]
export const Log = () => <GlassQuickLook files={files}>{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</GlassQuickLook>
