import { useState } from 'react'

import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const FEW = ['en', 'de', 'ka', 'ar']
const ALL = 'af am ar az be bg bn bs ca cs cy da de el en es et eu fa fi fil fr ga gl gu he hi hr hu hy id is it ja ka kk km kn ko ky lo lt lv mk ml mn mr ms my nb ne nl pa pl pt ro ru sk sl sq sr sv sw ta te th tr uk ur uz vi zh zu'.split(' ')

export const Basic = () => <GlassLanguageSwitcher languages={FEW} defaultValue="de" onValueChange={log('said')} />
export const Many = () => <GlassLanguageSwitcher languages={ALL} defaultValue="sv" onValueChange={log('said')} />
export const Empty = () => <GlassLanguageSwitcher languages={[]} />
export const Long = () => <GlassLanguageSwitcher languages={['en', { value: 'x-long', label: 'A language whose name is a good deal longer than any of its neighbours' }]} defaultValue="x-long" />
export const Page = () => <GlassLanguageSwitcher languages={FEW} onValueChange={log('said')} />
/** Each with the name on its button: what it is told, and what it is to say. */
export const Nearest = () => (
  <div className="flex flex-wrap gap-2">
    {[
      ['de-AT', ['en', 'de'], 'Deutsch'],
      ['EN_us', ['en-GB', 'en-US'], 'English (US)'],
      ['en-AU', ['de', 'en-US', 'en-GB'], 'English (US)'],
      ['zh-TW', ['zh-Hans', 'zh-Hant'], '繁體中文'],
      ['zh-HK', ['zh-Hans', 'zh-Hant'], '繁體中文'],
      ['zh', ['zh-TW', 'zh-CN'], '简体中文'],
      ['pt', ['pt-PT', 'pt-BR'], 'Português (Brasil)'],
      ['pt-BR', ['pt-BR', 'en'], 'Português'],
      ['es-AR', ['es-ES', 'es-AR'], 'Español (Argentina)'],
      ['sr-Latn', ['sr-Latn', 'sr'], 'Srpski'],
      ['klingon!', ['en', 'klingon!'], 'klingon!'],
      ['fr-BE', ['fr-CA', 'fr'], 'Français'],
      ['fr-CA', ['fr', 'fr-CA'], 'Français (Canada)'],
      ['no', ['en', 'nb'], 'Norsk bokmål'],
      ['nb-NO', ['nn', 'no'], 'Norsk'],
      ['ar-EG-u-nu-latn', ['ar', 'ar-EG-u-nu-latn', 'en'], 'العربية (مصر)'],
      ['ja', ['en', 'de'], ''],
    ].map(([value, languages, name]) => (
      <GlassLanguageSwitcher key={String(value)} aria-label={String(value)} languages={languages as string[]} value={value as string} id={`n-${name}`} />
    ))}
  </div>
)
export const Links = () => <GlassLanguageSwitcher languages={FEW.map((value) => ({ value, href: `#${value}` }))} defaultValue="en" onValueChange={log('said')} />
export const Refusing = () => <GlassLanguageSwitcher languages={FEW} value="de" onValueChange={log('said')} />
export const Late = () => {
  const [value, set] = useState('de')
  return <GlassLanguageSwitcher languages={FEW} value={value} onValueChange={(next) => void setTimeout(() => set(next), 80)} />
}
export const Looks = () => (
  <div className="flex items-center gap-3">
    {(['sm', 'md', 'lg'] as const).flatMap((size) => (['glass', 'plain'] as const).flatMap((variant) => (['name', 'code', 'icon'] as const).map((display) => <GlassLanguageSwitcher key={size + variant + display} aria-label={`${size} ${variant} ${display}`} {...{ size, variant, display }} languages={['pt-BR', 'pt-PT', 'de']} value={display === 'code' ? 'pt-BR' : 'de'} />)))}
  </div>
)
/** Narrower than their words. */
export const Narrow = () => (
  <div className="grid w-fit grid-cols-3 gap-3">
    {(['sm', 'md', 'lg'] as const).flatMap((size) => (['glass', 'plain'] as const).flatMap((variant) => ['w-24', 'w-40'].map((width) => <GlassLanguageSwitcher key={size + variant + width} {...{ size, variant }} className={width} languages={['pt-BR', 'pt-PT', 'de']} value="pt-BR" />)))}
  </div>
)
export const Off = () => <GlassLanguageSwitcher disabled languages={FEW} />
export const Changing = () => {
  const [languages, set] = useState(['de', 'de', 'en'])
  w.only = set
  return <GlassLanguageSwitcher languages={languages} defaultValue="de" />
}
