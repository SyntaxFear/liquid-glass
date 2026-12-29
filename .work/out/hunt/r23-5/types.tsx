import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
const locales = ['en', 'de'] as const
const parts = [{ label: 'A', value: 1 }] as const
export const a = <GlassLanguageSwitcher languages={locales} />
export const b = <GlassTreemap data={parts} />
export const c = <GlassMaskedInput />
export const d = <GlassAnalogClock size="xl" />
export const e = <GlassPoll question="" options={[]} value={['a']} />
export const f = <GlassWeatherCard place="" temperature="1" condition="clear" />
export const g = <GlassPoll question="" options={[]} multiple value={['a']} onValueChange={(v) => v.length} />
export const h = <GlassCookieConsent categories={[{ id: 'a', label: 'A' }] as const} />
