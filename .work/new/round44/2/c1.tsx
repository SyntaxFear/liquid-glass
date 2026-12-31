import { lazy, startTransition, Suspense, useEffect, useState } from 'react'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { useLate } from '/home/user/liquid-glass/.work/out/hunt/r44-2/late'
export { Sign, TransferOwn } from '/home/user/liquid-glass/.work/out/hunt/r44-2/b1'
const w = () => window as any
const GB = 1e9
const D: any = {
  0: [], 1: [{ label: 'Photos', value: 41 * GB }], 2: [{ label: 'Photos', value: 41 * GB }, { label: 'Apps', value: 28 * GB }, { label: 'Mail', value: 3 * GB }, { label: 'System', value: 14 * GB }], 3: [{ label: 'Photos', value: 90 * GB }, { label: 'System', value: 14 * GB }],
}
export const Storage = () => { const [n, set] = useState(0); useEffect(() => void (w().data = set), []); return <div className="flex max-w-md flex-col gap-10"><GlassStorageMeter label="Disk" data={D[n]} max={128 * GB} /><GlassStorageMeter tube={false} label="Plain" data={D[n]} max={128 * GB} /></div> }
export const Fresh = () => <div className="flex max-w-md flex-col gap-10"><GlassStorageMeter label="Disk" data={D[2]} max={128 * GB} /><GlassStorageMeter tube={false} label="Plain" data={D[2]} max={128 * GB} /></div>
export const Lazy = () => { const [C] = useState(() => lazy(async () => { await new Promise((r) => setTimeout(r, 500)); return { default: GlassStorageMeter } })); const [n, set] = useState(1); useEffect(() => { setTimeout(() => set(2), 900) }, []); return <Suspense fallback="…"><div className="max-w-md"><C label="Disk" data={D[n]} max={128 * GB} /></div></Suspense> }
const G = ['Trips', 'Places', 'Company']
const Foot = ({ glass, more }: any) => <GlassFooter variant={glass ? 'glass' : 'plain'}><GlassFooterBrand description="Slow travel, since 2014.">Wayfare</GlassFooterBrand><GlassFooterLinks>{G.map((g) => <GlassFooterGroup key={g} title={g} {...(more?.(g) ?? {})}>{['One', 'Two', 'Three'].map((l) => <GlassFooterLink key={l} href="#">{g + ' ' + l}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks><GlassFooterEnd>© 2026 Wayfare<GlassFooterLink href="#">Terms</GlassFooterLink></GlassFooterEnd></GlassFooter>
export const Footer = () => <Foot />
export const FooterKept = () => { const [open, set] = useLate<string | null>(null, 'open'); return <Foot glass more={(g: string) => ({ open: open === g, onOpenChange: (is: boolean) => set(is ? g : null) })} /> }
