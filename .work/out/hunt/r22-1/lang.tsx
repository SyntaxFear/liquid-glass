import { useEffect, useState } from 'react'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
const LIST = ['en', 'de', 'ka', 'pt-BR']
/** A site that sets the page's language itself, with a switcher in its header and one in its footer. */
export const Two = () => <div className="flex gap-3">{['header', 'footer'].map((id) => <GlassLanguageSwitcher key={id} id={id} languages={LIST} onValueChange={(l) => { document.documentElement.lang = l }} />)}</div>
/** An app whose address says the language; the header stays as one goes from page to page. */
export const Spa = () => {
  const [at, set] = useState(() => location.hash.slice(2) || 'en')
  useEffect(() => { const go = () => set(location.hash.slice(2) || 'en'); window.addEventListener('hashchange', go); return () => window.removeEventListener('hashchange', go) }, [])
  useEffect(() => { document.documentElement.lang = at }, [at])
  return <><GlassLanguageSwitcher id="header" languages={LIST.map((value) => ({ value, href: `#/${value}` }))} /><h1>{at}</h1></>
}
export const Keeps = () => <GlassLanguageSwitcher id="header" defaultValue="de" languages={LIST} />
/** Never sets `lang`. */
export const Never = () => <GlassLanguageSwitcher id="header" languages={LIST} />
