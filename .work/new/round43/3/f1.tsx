import { useState } from 'react'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import A from '@/docs/demos/glass-footer-basic'
import B from '@/docs/demos/glass-footer-glass'
const W = () => window as any
export const Demos = () => <div className="flex flex-col gap-8"><A /><B /></div>
export function Next() { const [theme, setTheme] = useState<string | undefined>(undefined); W().know = setTheme; return <><GlassThemeSwitcher value={theme} onValueChange={setTheme} /><i id="c"><GlassThemeSwitcher compact value={theme} onValueChange={setTheme} /></i></> }
const Link = ({ to, ...p }: any) => <a href={to} {...p} />
const Logo = () => <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /></svg>
export function Usage() {
  const [open, setOpen] = useState(true); W().log ??= []
  return <div className="flex min-h-dvh flex-col"><main>Page</main>
    <GlassFooter className="mt-auto" id="f" data-k="1" ref={(e: any) => { W().el = e }}>
      <GlassFooterBrand href="/" description="Slow travel, since 2014." title="Home"><Logo /> Wayfare</GlassFooterBrand>
      <GlassFooterLinks aria-label="Fuß" id="nav">
        <GlassFooterGroup title="Company" open={open} onOpenChange={(o: boolean) => { W().log.push(o); if (!W().no) setOpen(o) }} id="g"><GlassFooterLink href="/about">About</GlassFooterLink><GlassFooterLink asChild current><Link to="/jobs" className="own">Jobs</Link></GlassFooterLink></GlassFooterGroup>
        <GlassFooterGroup title={<>Long <em>title</em> of a group</>}><GlassFooterLink href="#h" onClick={() => W().log.push('link')} target="_blank">Donaudampfschifffahrtsgesellschaft</GlassFooterLink>{false}</GlassFooterGroup>
        <GlassFooterGroup title="Third" defaultOpen><GlassFooterLink href="#t">Here</GlassFooterLink></GlassFooterGroup>
      </GlassFooterLinks>
      <GlassFooterEnd>© 2026 Wayfare <GlassFooterLink href="/terms">Terms</GlassFooterLink><GlassFooterActions><button>Lang</button></GlassFooterActions></GlassFooterEnd>
    </GlassFooter></div>
}
export const Var = () => <div className="flex flex-col gap-10">
  <GlassFooter><GlassFooterEnd>© 2026 A single line<GlassFooterActions>Berlin, Oslo</GlassFooterActions></GlassFooterEnd></GlassFooter>
  <GlassFooter><GlassFooterBrand asChild><Link to="/x"><Logo />Router</Link></GlassFooterBrand><GlassFooterEnd>© 2026</GlassFooterEnd></GlassFooter>
  <div className="rounded-3xl bg-[#be123c] p-4"><GlassFooter variant="glass" className="rounded-xl"><GlassFooterLinks>{['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((t) => <GlassFooterGroup key={t} title={'Group ' + t}><GlassFooterLink href="#a" current={t === 'B'}>One</GlassFooterLink><GlassFooterLink href="#a">Two</GlassFooterLink></GlassFooterGroup>)}</GlassFooterLinks><GlassFooterEnd>© 2026</GlassFooterEnd></GlassFooter></div>
</div>
