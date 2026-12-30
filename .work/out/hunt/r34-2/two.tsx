import { useRef, useState } from 'react'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v?: unknown) => void (w[name] = [...(w[name] ?? []), v])
const LONG = 'The oven went at six in the morning. We were open again by noon. And then it went again, and they came again, and nobody asked what it would cost until it was done, which was on a Sunday, in the rain, with the whole street watching us from under one umbrella.'
export const Quotes = () => {
  const r = useRef<HTMLElement>(null)
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-4">
        <GlassTestimonial id="a" data-x="1" title="t" style={{ zIndex: 2 }} ref={r} name="Ana Beridze" description="Bakery owner, Tbilisi" rating={5}>Short.</GlassTestimonial>
        <GlassTestimonial id="b" name="Kwame Boateng" rating={3.5} ratingLabel={(v, m) => `${v} von ${m}`} trailing="May 2026" lines={3} moreLabel="Mehr" lessLabel="Weniger">{LONG}</GlassTestimonial>
        <GlassTestimonial id="c" name="Yuki" href="#yuki" avatar={null} marks={false} variant="plate" lines={2}>{LONG}</GlassTestimonial>
      </div>
      {['de', 'fr', 'ka', 'tr', 'ja', 'ar'].map((l) => <div key={l} lang={l}><GlassTestimonial name={l} variant="plate" size={l === 'de' ? 'lg' : 'md'} avatar={<b>Q</b>}>Text</GlassTestimonial></div>)}
      <GlassMarquee><GlassTestimonial id="m" variant="plate" className="w-72" name="In a marquee" lines={2} rating={4}>{LONG}</GlassTestimonial></GlassMarquee>
    </div>
  )
}
const ACC = [{ value: 'a', name: 'Mateo Silva', email: 'm@s', status: 'online' as const, statusLabel: 'Da' }, { value: 'b', name: 'Mateo Silva', email: 'm@h' }, { value: 'c', email: 'only@mail' }, { value: 'd', name: 'Off', disabled: true }]
export const Users = () => {
  const [a, set] = useState('a'); const r = useRef<HTMLButtonElement>(null); w.ref = r
  return (
    <div className="flex flex-wrap items-start gap-6">
      <GlassUserMenu ref={r} id="u" data-x="1" label="Konto" className="shadow-none" user={{ name: 'Ana Beridze', email: 'ana@example.com', status: 'away', statusLabel: 'Weg' }} onOpenChange={log('opens')}>
        <GlassMenuItem onSelect={() => log('sel')('settings')}>Settings<GlassMenuShortcut keys="mod+," /></GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => log('sel')('out')}>Sign out</GlassMenuItem>
      </GlassUserMenu>
      <GlassUserMenu user={null} size="lg"><GlassMenuItem>Sign in</GlassMenuItem></GlassUserMenu>
      <GlassUserMenu details size="sm" variant="plain" user={ACC[0]} head={false} side="bottom" align="start"><GlassUserMenuAccounts accounts={ACC} value={a} onValueChange={(v) => { log('acc')(v); setTimeout(() => set(v), 100) }} label="Konten" /><GlassUserMenuAccounts accounts={[]} /></GlassUserMenu>
      <GlassUserMenu details size="lg" user={{ email: 'only@example.com' }} disabled><GlassMenuItem>X</GlassMenuItem></GlassUserMenu>
      <GlassUserMenu user={ACC[1]} trigger={<button id="mine" onClick={() => log('clicked')('x')}>Mine</button>}><GlassMenuItem>Y</GlassMenuItem></GlassUserMenu>
      <GlassUserMenu user={ACC[1]} label="none" />
    </div>
  )
}
export const Langs = () => <div className="grid grid-cols-6 gap-2">{'ka pl cs sk hu ro bg hr sr sl mk el uk ru be he da sv fi nb nl it es pt lt lv et is sq hy az kk ko zh vi id fa hi ca eu tr de'.split(' ').map((l) => <div key={l} lang={l}><GlassTestimonial name={l} variant="plate" avatar={null}>Aa</GlassTestimonial></div>)}</div>
// (for Tailwind, with the patch:) [&:lang(is,ka,mk)]:[quotes:'„'_'“'] [&:lang(be,hy,sq)]:[quotes:'«'_'»']
