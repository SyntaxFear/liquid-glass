import { useState } from 'react'

import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'

const SAYS = { system: 'As your system has it', light: 'Always light', dark: 'Always dark' }

// In a list of settings, with its words. The list is glass already, so the switcher has none of its own
// (`plain`). With a `value` of yours it only tells what was chosen: here a line, in an app your theme.
export default function Demo() {
  const [theme, setTheme] = useState<GlassTheme>('system')
  return (
    <div className="flex min-h-64 w-full max-w-lg items-center">
      <GlassItemGroup aria-label="Settings">
        <GlassItem title="Appearance" description={SAYS[theme]} actions={<GlassThemeSwitcher variant="plain" size="sm" showLabel label="Appearance" className="max-sm:mb-2" value={theme} onValueChange={setTheme} />} />
        <GlassItem title="Language" description="Of the whole app" meta="English" />
      </GlassItemGroup>
    </div>
  )
}
