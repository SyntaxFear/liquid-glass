import { useEffect, type ReactNode } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { setGlassTempo } from '@/components/liquid-glass/engine'
import { useGlassTempo } from '@/components/liquid-glass/glass-layer'

import type { Locale } from './i18n'
import { UI } from './ui'

/**
 * The kit's own Switch for the kit's `tempo` (off: default, on: quick, in orange): it sets the page's tempo (`setGlassTempo`), so every
 * preview on the page plays it, and leaving the page puts it back to the default.
 */
function TempoSwitch({ locale }: { locale: Locale }) {
  const t = UI[locale].tempo
  const tempo = useGlassTempo()
  useEffect(() => () => setGlassTempo('default'), [])
  return (
    <div title={t.quickHint} className="flex items-center pr-1">
      <Switch size="sm" color="#ff9500" label={t.quick} checked={tempo === 'quick'} onChange={(on) => setGlassTempo(on ? 'quick' : 'default')} />
    </div>
  )
}

/** The switch, and whether it is on. In a file of its own: only the pages of components with a `tempo` load it. */
export function Tempo({ locale, children }: { locale: Locale; children: (quick: boolean, control: ReactNode) => ReactNode }) {
  return children(useGlassTempo() === 'quick', <TempoSwitch locale={locale} />)
}
