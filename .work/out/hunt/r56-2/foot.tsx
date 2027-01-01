import { useState } from 'react'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
export function Scene() { const [open, setOpen] = useState<string | null>('Visit'), [ok, setOk] = useState(false)
  const groups: Record<string, string[]> = { Visit: ['Opening hours and how to get here by bus, boat or bicycle', 'Tickets'], Learn: ['Schools'], About: ['People', 'Press', 'Jobs'] }
  return <div className="relative isolate -m-4 flex min-h-dvh flex-col bg-[#0a84ff] px-3 pb-3"><main className="p-4">A short page</main><GlassFooter variant="glass" className="mt-auto"><GlassFooterBrand href="#" description="A harbour museum.">Boathouse</GlassFooterBrand>
    <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setOk(true) }}><GlassInput aria-label="Email" placeholder="Email" className="min-w-0 flex-1" /><GlassButton type="submit">{ok ? 'Thank you' : 'Write to me'}</GlassButton></form>
    <GlassFooterLinks>{Object.entries(groups).map(([t, l]) => <GlassFooterGroup key={t} title={t} open={open === t} onOpenChange={(o) => setOpen(o ? t : null)}>{l.map((x) => <GlassFooterLink key={x} href={`#${x}`}>{x}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks>
    <GlassFooterEnd>© 2027 Boathouse<GlassFooterLink href="#p">Privacy</GlassFooterLink><GlassFooterActions><GlassPopover><GlassPopoverTrigger>Where are you?</GlassPopoverTrigger><GlassPopoverContent aria-label="Where"><GlassCascader aria-label="Place" className="w-full" options={[{ value: 'e', label: 'Europe', children: [{ value: 'p', label: 'Porto' }, { value: 'b', label: 'Bergen' }] }]} /></GlassPopoverContent></GlassPopover><GlassSoftButton variant="bare" iconOnly aria-label="Feed">F</GlassSoftButton></GlassFooterActions></GlassFooterEnd></GlassFooter></div> }
