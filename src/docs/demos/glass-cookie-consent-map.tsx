import { useState } from 'react'

import { GlassCookieConsent, type GlassCookieChoice, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const categories = [
  { id: 'necessary', label: 'Necessary', description: 'That you are signed in.', required: true },
  { id: 'maps', label: 'Maps', description: 'They come from another site, which then sees your address.' },
]

const KEY = 'demo-map-cookies'

// The map is there only with a yes. The answer is kept by the page itself (`choice`), and both buttons ask for
// it again: what was chosen is still switched on.
export default function Demo() {
  const [choice, setChoice] = useState<GlassCookieChoice>({ necessary: true, maps: false })
  const { ask } = useCookieConsent({ storageKey: KEY })
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-3 p-4">
      <div className="grid h-52 place-items-center overflow-clip rounded-2xl bg-current/5">
        {choice.maps ? (
          <svg role="img" aria-label="The harbour on a map" viewBox="0 0 160 80" preserveAspectRatio="xMidYMid slice" className="size-full">
            <path fill="#cfe3c4" d="M0 0h160v80H0z" />
            <path fill="#8cc4dc" d="M0 52c30-12 50 6 78-4s50-30 82-22v54H0z" />
            <path fill="none" stroke="#fff" strokeWidth="4" d="M-4 30c40 4 60-10 90-8s40-14 80-16M58-4l14 52" />
            <circle cx="76" cy="46" r="5" fill="#df2530" stroke="#fff" strokeWidth="2" />
          </svg>
        ) : (
          <GlassEmptyState size="sm" title="The map needs your yes" actions={<GlassEmptyStateAction onClick={ask}>Choose</GlassEmptyStateAction>}>
            It comes from another site.
          </GlassEmptyState>
        )}
      </div>
      <GlassSoftButton variant="bare" className="self-center" onClick={ask}>
        Cookies on this page
      </GlassSoftButton>
      <GlassCookieConsent storageKey={KEY} categories={categories} choice={choice} onConsent={setChoice} align="end" />
    </GlassPanel>
  )
}
