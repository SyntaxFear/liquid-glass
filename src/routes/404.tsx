import { createFileRoute } from '@tanstack/react-router'

import { NotFound } from '#/site/not-found'

// A real page so the prerenderer writes /404.html (the host serves it for every address that is not there).
export const Route = createFileRoute('/404')({
  head: () => ({
    meta: [{ title: 'Page not found — Liquid Glass UI' }, { name: 'robots', content: 'noindex' }],
  }),
  component: () => <NotFound />,
})
