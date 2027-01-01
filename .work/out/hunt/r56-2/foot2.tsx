import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const groups: Record<string, string[]> = { Visit: ['Opening hours', 'Tickets'], Learn: ['Schools'], About: ['People', 'Press', 'Jobs'], Shop: ['Boats', 'Books'] }
const F = ({ last }: { last?: boolean }) => { const mail = <form className="flex gap-2"><GlassInput aria-label="Email" placeholder="Email" className="w-52" /><GlassButton type="submit">Write to me</GlassButton></form>
  return <GlassFooter><GlassFooterBrand href="#" description="A harbour museum.">Boathouse</GlassFooterBrand>{!last && mail}<GlassFooterLinks>{Object.entries(groups).map(([t, l]) => <GlassFooterGroup key={t} title={t}>{l.map((x) => <GlassFooterLink key={x} href="#">{x}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks>{last && mail}<GlassFooterEnd>© 2027 Boathouse</GlassFooterEnd></GlassFooter> }
export const Mid = () => <F />
export const Last = () => <F last />
