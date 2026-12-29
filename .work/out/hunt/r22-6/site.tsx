import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
const w = window as any; w.said = []
const say = (s: string) => void w.said.push(s)
const Link = ({ to, children, ...rest }: any) => <a href={to} onClick={(e) => { e.preventDefault(); say('go ' + to) }} {...rest}>{children}</a>
const cats = [
  { id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true },
  { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' },
  { id: 'maps', label: 'Maps' },
]
const P = ({ n = 30 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="my-4">Line {i} of the walk from Mestia to Ushguli, which goes over two passes and through four villages.</p>)}</>
const Foot = ({ ask }: { ask: () => void }) => (
  <GlassFooter>
    <GlassFooterBrand asChild description="Slow travel, since 2014."><Link to="/"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="currentColor" /></svg> Wayfare</Link></GlassFooterBrand>
    <GlassFooterLinks>
      {['Trips', 'Places', 'Company'].map((t) => (
        <GlassFooterGroup key={t} title={t}>
          <GlassFooterLink href={`#${t}`}>All {t}</GlassFooterLink>
          <GlassFooterLink asChild><Link to="/jobs">Jobs {t}</Link></GlassFooterLink>
          <GlassFooterLink asChild><button type="button" onClick={ask}>Cookies {t}</button></GlassFooterLink>
        </GlassFooterGroup>
      ))}
    </GlassFooterLinks>
    <GlassFooterEnd>
      © {2026} Wayfare
      <GlassFooterLink href="/terms">Terms</GlassFooterLink>
      <GlassFooterActions><GlassMenu><GlassMenuTrigger size="sm">English</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Deutsch</GlassMenuItem></GlassMenuContent></GlassMenu></GlassFooterActions>
    </GlassFooterEnd>
  </GlassFooter>
)
export const Site = () => {
  const { choice, ask, forget } = useCookieConsent()
  const [title, setTitle] = useState('Svaneti'); const [long, setLong] = useState(1)
  w.forget = forget; w.setTitle = setTitle; w.setLong = setLong
  return (
    <div className="">
      <GlassScrollProgress />
      <main className="px-4">
        <GlassPageHeader title={title} description={long > 1 ? 'words '.repeat(long * 10) : 'Six days on foot, from Mestia to Ushguli.'} back={<GlassPageHeaderBack asChild><Link to="/trips">Trips</Link></GlassPageHeaderBack>}
          actions={<><GlassSoftButton size="lg" onClick={() => say('share')}>Share</GlassSoftButton><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="lg" iconOnly aria-label="More">…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => say('dup')}>Duplicate</GlassMenuItem></GlassMenuContent></GlassMenu></>}>
          <GlassTabs options={[{ value: 'a', label: 'Plan' }, { value: 'b', label: 'Map' }] as any} defaultValue="a" />
        </GlassPageHeader>
        <GlassDialog><GlassDialogTrigger>Edit</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
        <P />
        <div data-choice="" className="wrap-anywhere">{JSON.stringify(choice)}</div>
        <GlassButton onClick={ask}>Cookies</GlassButton>
      </main>
      <Foot ask={ask} />
      <GlassCookieConsent policy={<a href="/privacy">Read more</a>} categories={cats} onConsent={(c) => say(JSON.stringify(c))} />
    </div>
  )
}
/** The app keeps the answer, and its server is slow. */
export const Kept = () => {
  const [choice, set] = useState<any>(null)
  const { ask } = useCookieConsent()
  return <div className="h-[1200px]"><GlassButton onClick={ask}>Cookies</GlassButton><i>{JSON.stringify(choice)}</i><GlassCookieConsent choice={choice} categories={cats} onConsent={(c) => { say('c'); setTimeout(() => set(c), 700) }} /></div>
}
/** An app whose page stands still: a scrolling box. */
export const App = () => (
  <div className="flex h-screen flex-col">
    <div className="h-14 shrink-0 bg-neutral-300">bar</div>
    <div data-box="" className="min-h-0 flex-1 overflow-y-auto bg-white">
      <GlassScrollProgress className="sticky top-0" />
      <div className="px-4"><GlassPageHeader title="Orders" actions={<GlassSoftButton size="lg">New</GlassSoftButton>} /><article><P /></article></div>
    </div>
  </div>
)
export const Article = () => (
  <div>
    <div className="fixed inset-x-0 top-0 z-10 h-14 bg-neutral-300">bar</div>
    <GlassScrollProgress from="article" className="top-14" color="#e11" />
    <div className="h-[500px] pt-14">hero</div><article><P n={20} /></article><P n={10} />
  </div>
)
