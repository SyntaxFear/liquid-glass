import { createFileRoute } from '@tanstack/react-router'

import { docHead } from '#/site/doc-head'
import { DocArticle } from '#/site/doc-page'
import { arrive, loadPage } from '#/site/pages'

export const Route = createFileRoute('/docs/')({
  loader: (to) => arrive(to, loadPage('introduction')),
  head: () => docHead('introduction', '/docs'),
  component: () => <DocArticle slug="introduction" />,
})
