import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassFooter, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w['L' + n] = [...(w['L' + n] ?? []), v])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const pic = (i: number, h: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="${h}"><path fill="hsl(${i * 47} 45% 60%)" d="M0 0h400v${h}H0z"/><circle cx="200" cy="${h / 2}" r="70" fill="hsl(${i * 47 + 120} 55% 40%)"/></svg>`)}`
type Shot = { id: number; h: number; name: string; liked?: boolean }
const shots = (n: number, from = 0): Shot[] => Array.from({ length: n }, (_, i) => ({ id: from + i, h: [300, 520, 240, 400, 640, 260, 480][(from + i) % 7], name: `Picture ${from + i}` }))
const P = 'Six days on foot, over two passes and along a river that is louder than any of us. We slept where somebody had a bed, ate what was on the stove, and carried less each day. '
export const Magazine = () => {
  const [lang, setLang] = useState('en')
  const [ready, setReady] = useState(false)
  const [all, setAll] = useState<Shot[]>(shots(5))
  const [busy, setBusy] = useState(false)
  const [view, setView] = useState('all')
  const [menu, setMenu] = useState(false)
  const [year, setYear] = useState(false)
  const [plan, setPlan] = useState('')
  useEffect(() => { const t = setTimeout(() => setReady(true), 700); return () => clearTimeout(t) }, [])
  w.state = { lang, plan, n: all.length, view }
  const seen = view === 'all' ? all : all.filter((s) => s.liked)
  return (
    <div className="mx-auto max-w-4xl px-4 pb-8 text-neutral-900 dark:text-white">
      <GlassScrollProgress from="article" />
      <GlassPageHeader title="Six days in Svaneti" description="By Nino, 12 minutes" back={<GlassPageHeaderBack href="#all">Journal</GlassPageHeaderBack>} actions={<><GlassSoftButton size="lg" onClick={() => setMenu(true)}>Reading</GlassSoftButton></>} />
      {ready ? <article className="grid gap-5 text-[17px] leading-7">
        {Array.from({ length: 7 }, (_, i) => <p key={i}>{P.repeat(3)}</p>)}
        <GlassPanel className="p-5"><GlassReadMore lines={3}>{P.repeat(12)}</GlassReadMore></GlassPanel>
        <p id="last">{P}</p>
      </article> : <p>Loading</p>}
      <section className="mt-12" id="pictures">
        <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-xl font-semibold">Pictures</h2><GlassTabs aria-label="Which" value={view} onValueChange={setView} options={[{ value: 'all', label: 'All' }, { value: 'liked', label: 'Kept' }]} /></div>
        <GlassLightbox><GlassMasonryGrid columnWidth={150} columns={4} className="gap-3">
          {seen.map((s) => <figure key={s.id} data-shot={s.id} className="overflow-hidden rounded-[20px] bg-black/5 dark:bg-white/5"><GlassLightboxImage src={pic(s.id, s.h)} alt={s.name} width={400} height={s.h} className="block w-full" />
            <figcaption className="flex items-center justify-between gap-2 p-3 text-sm"><span>{s.name}</span><GlassSoftButton size="sm" aria-pressed={!!s.liked} aria-label={`Keep ${s.name}`} onClick={() => setAll((l) => l.map((x) => (x.id === s.id ? { ...x, liked: !x.liked } : x)))}>{s.liked ? 'Kept' : 'Keep'}</GlassSoftButton></figcaption></figure>)}
        </GlassMasonryGrid></GlassLightbox>
        <div className="mt-5 grid justify-items-center"><GlassButton disabled={busy} onClick={async () => { setBusy(true); await wait(400); setAll((l) => [...l, ...shots(5, l.length)]); setBusy(false) }}>More</GlassButton></div>
      </section>
      <section className="mt-12" id="plans">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">Read all of it</h2><GlassToggle size="sm" pressed={year} onPressedChange={setYear}>By the year</GlassToggle></div>
        <GlassSpotlightGroup className="grid gap-4 sm:grid-cols-3">
          {[['Reader', 4], ['Friend', 9], ['House', 19]].map(([n, m]) => <GlassSpotlightCard key={n} className="flex flex-col gap-3 p-5"><div className="flex items-center justify-between"><h3 className="text-[17px] font-semibold">{n}</h3>{n === 'Friend' && <GlassChip size="sm" tone="blue">Most take it</GlassChip>}</div><p className="text-2xl font-semibold tabular-nums">${year ? +m * 10 : m}</p><p className="flex-1 text-sm">{P.slice(0, 80)}</p><GlassButton onClick={() => { log('plan', n); setPlan(String(n)) }}>{plan === n ? 'Chosen' : 'Take it'}</GlassButton></GlassSpotlightCard>)}
        </GlassSpotlightGroup>
      </section>
      <GlassFooter className="mt-16"><GlassFooterBrand href="#top" description="Written on the way">Wayfare</GlassFooterBrand>
        <GlassFooterLinks><GlassFooterGroup title="Journal"><GlassFooterLink href="#a">New</GlassFooterLink><GlassFooterLink href="#b">Old</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="House"><GlassFooterLink href="#c">About</GlassFooterLink></GlassFooterGroup></GlassFooterLinks>
        <GlassFooterEnd><span>© 2026 Wayfare</span><GlassLanguageSwitcher side="top" align="end" size="sm" languages={[{ value: 'en', href: '#/en' }, { value: 'de', href: '#/de' }, { value: 'ka', href: '#/ka' }, { value: 'pt-BR', href: '#/br' }, { value: 'pt-PT', href: '#/pt' }]} onValueChange={(v) => log('lang', v)} /></GlassFooterEnd></GlassFooter>
      <GlassBackToTop />
      <GlassSheet open={menu} onOpenChange={setMenu}><GlassSheetContent><GlassSheetTitle>Reading</GlassSheetTitle><GlassSheetBody><div className="grid gap-4 pb-6"><div className="flex items-center justify-between"><span>Language</span><GlassLanguageSwitcher variant="plain" languages={['en', 'de', 'ka', 'ar', 'ja', 'fr', 'es', 'it', 'pt-BR', 'pt-PT', 'nl', 'sv']} value={lang} onValueChange={setLang} /></div>
        <GlassInput aria-label="Note" placeholder="A note" />
        <div className="relative"><div id="terms" className="h-40 overflow-y-auto rounded-2xl bg-current/5 p-3 text-sm">{P.repeat(10)}</div><GlassScrollProgress className="absolute" /></div></div></GlassSheetBody></GlassSheetContent></GlassSheet>
    </div>
  )
}
