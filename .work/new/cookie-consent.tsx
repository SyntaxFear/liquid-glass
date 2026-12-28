import { useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent, type GlassCookieChoice, type GlassCookieConsentProps } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
const three = [
  { id: 'necessary', label: 'Necessary', description: 'Your basket.', required: true },
  { id: 'statistics', label: 'Statistics', description: 'Which pages are read.' },
  { id: 'maps', label: 'Maps' },
]
const Page = ({ children, ...rest }: Partial<GlassCookieConsentProps>) => {
  const { choice, ask, forget } = useCookieConsent({ storageKey: rest.storageKey, version: rest.version })
  w().forget = forget
  return (
    <div className="flex flex-col items-start gap-2">
      <GlassCookieConsent categories={three} policy={<a href="#more">Read more</a>} onConsent={(c) => say('consent', JSON.stringify(c))} {...rest}>
        {children}
      </GlassCookieConsent>
      <GlassButton onClick={ask}>Ask</GlassButton>
      <p data-choice="">{JSON.stringify(choice)}</p>
    </div>
  )
}
export const Basic = () => <Page />
export const Empty = () => <Page categories={[{ id: 'necessary', label: 'Necessary', required: true }]} />
export const Nothing = () => <Page categories={[]} />
export const Many = () => <Page categories={[three[0], ...Array.from({ length: 12 }, (_, i) => ({ id: `c${i}`, label: `Category ${i + 1}`, description: 'What it is for, in a line of words that is longer than the card is wide.' }))]} />
export const Long = () => (
  <Page
    labels={{ title: 'Datenschutzeinstellungen', accept: 'Alle Einwilligungen erteilen', reject: 'Nur technisch notwendige', choose: 'Einstellungen im Einzelnen anpassen', save: 'Ausgewählte Einstellungen speichern' }}
    categories={[three[0], { id: 'long', label: 'Donaudampfschifffahrtsgesellschaftskapitaensmuetze', description: 'https://example.com/a/very/long/address/without/any/break/in/it' }]}
  >
    Wir speichern, was diese Seite zum Funktionieren braucht.
  </Page>
)
export const NewVersion = () => <Page version={2} />
export const NewCategory = () => <Page categories={[...three, { id: 'films', label: 'Films' }]} />
export const Short = () => <Page days={0.00001} />
export const Named = () => (
  <>
    <Page storageKey="one" />
    <Page storageKey="two" align="end" />
  </>
)
export const Yours = ({ from = null, late = 0 }: { from?: GlassCookieChoice | null; late?: number }) => {
  const [choice, set] = useState<GlassCookieChoice | null>(from)
  return (
    <>
      <Page choice={choice} align="center" onConsent={(c) => (say('consent', JSON.stringify(c)), late < 0 || setTimeout(() => set(c), late))} />
      <p data-yours="">{JSON.stringify(choice)}</p>
    </>
  )
}
export const YoursAnswered = () => <Yours from={{ necessary: true, statistics: true, maps: false }} />
export const Refusing = () => <Yours late={-1} />
export const InForm = () => (
  <form onSubmit={(e) => (e.preventDefault(), say('submit'))}>
    <Page />
  </form>
)
const Under = ({ children }: { children: ReactNode }) => <div className="flex h-[1500px] flex-col justify-end">{children}</div>
export const Reading = () => (
  <>
    <Page className="mine max-w-80" />
    <Under>
      <button onClick={() => say('pressed')}>End</button>
    </Under>
  </>
)
export const InDialog = () => (
  <>
    <GlassDialog>
      <GlassDialogTrigger asChild>
        <GlassButton>Dialog</GlassButton>
      </GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Outer</GlassDialogTitle>
      </GlassDialogContent>
    </GlassDialog>
    <Page />
  </>
)
export const Written = () => (
  <>
    <a href="#top">First link</a>
    <Page />
    <button onClick={() => say('pressed')}>Last</button>
  </>
)
