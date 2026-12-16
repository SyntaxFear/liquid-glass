// @ts-nocheck
import { GlassButton } from '@/components/liquid-glass/glass-button'
const Link = (p) => <a {...p} />
export default function X() { return <div className="flex h-screen items-center gap-4 bg-stage p-6">
<GlassButton asChild><a href="#on">A link</a></GlassButton><GlassButton asChild disabled><a href="#a">A link, off</a></GlassButton><GlassButton asChild disabled><Link href="#link">A router's Link, off</Link></GlassButton><GlassButton asChild disabled><button>A button, off</button></GlassButton></div> }
