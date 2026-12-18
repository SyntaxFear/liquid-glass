import { StartClient } from '@tanstack/react-start/client'
import { StrictMode, startTransition } from 'react'
import { hydrateRoot } from 'react-dom/client'

import { startedFrom } from './fresh'
import { loadAddress } from './pages'

// Where the site starts in the browser (vite.config.ts names this file). It is TanStack Start's own
// entry but for one thing: the page's text and demos are fetched first, so that React finds in its
// hands what the server wrote. If they cannot be had, the page stays as it came: it can be read,
// and its links work.
startedFrom(import.meta.url)
loadAddress(window.location.pathname).then(
  () =>
    startTransition(() => {
      hydrateRoot(
        document,
        <StrictMode>
          <StartClient />
        </StrictMode>,
      )
    }),
  (error) => console.error(error),
)
