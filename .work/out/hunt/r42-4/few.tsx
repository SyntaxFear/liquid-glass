import { useState } from 'react'
import { createToggleController, GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
const w = window as any; const log = (s: string) => (w.log ??= []).push(s)
const wait = (n: string) => new Promise<void>((r, j) => setTimeout(() => (n === 'Ada' ? j(new Error('no')) : r()), 600))
const ctl = createToggleController()
export const People = () => {
  const [ids, setIds] = useState(['Mia', 'Jonas', 'Ada', 'Leo'])
  return <div className="flex flex-col gap-4 p-4"><ul>{ids.map((n) => <li key={n} className="flex w-72 max-w-full justify-between p-2">{n}<GlassFollowButton variant="soft" aria-label={`Follow ${n}`} defaultPressed={n === 'Mia'} onPressedChange={(v, d: any) => { log(`${n} ${v}`); if (n === 'Leo') { d.cancel(); return } return wait(n) }} onPressError={() => log(`${n} failed`)} /></li>)}</ul>
    <GlassFollowButton aria-label="Follow team" controller={ctl} label="Join" pressedLabel="Requested" undoLabel="Cancel" /><button onClick={() => ctl.toggle()}>From elsewhere</button><button onClick={() => setIds((a) => a.filter((x) => x !== 'Jonas'))}>Drop Jonas</button>
    <div className="self-start"><GlassThemeSwitcher compact turn={(change, control) => { const played = sweepPage({ ...sweepFrom(control, 'center'), work: Promise.resolve(), change }); log('played ' + !!played); if (!played) change() }} /></div>
    <div id="part" className="rounded-xl bg-white p-4 text-black dark:bg-black dark:text-white">Part<GlassThemeSwitcher label="Part" target="#part" storageKey={null} showLabel /></div>
    <GlassFooter variant="glass" className="mt-6"><GlassFooterBrand href="#" description="Slow travel, since 2014.">Wayfare</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Company"><GlassFooterLink href="#a" current>About</GlassFooterLink><GlassFooterLink href="#j">Jobs</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Help" defaultOpen><GlassFooterLink href="#c">Contact</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 <GlassFooterLink href="#t">Terms</GlassFooterLink></GlassFooterEnd></GlassFooter></div>
}
