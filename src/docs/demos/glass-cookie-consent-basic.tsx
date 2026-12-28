import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'

const categories = [
  { id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true },
  { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' },
  { id: 'maps', label: 'Maps', description: 'The map of the harbour comes from another site.' },
]

const KEY = 'demo-cookies'

// On a page of yours it comes by itself, at the foot of the window. Here a button lets it in, and takes the
// last answer back, so that it asks as if you were new.
export default function Demo() {
  const [visited, setVisited] = useState(false)
  const { choice, forget } = useCookieConsent({ storageKey: KEY })
  const allowed = choice && categories.filter(({ id }) => choice[id]).map(({ label }) => label)
  return (
    <div className="flex flex-col items-center gap-4">
      <GlassButton
        onClick={() => {
          forget()
          setVisited(true)
        }}
      >
        Visit the page
      </GlassButton>
      <p role="status" className="text-sm text-muted-foreground">
        {allowed ? `Allowed: ${allowed.join(', ')}` : 'No answer yet'}
      </p>
      {visited && <GlassCookieConsent storageKey={KEY} categories={categories} policy={<a href="#privacy">Read more</a>} />}
    </div>
  )
}
