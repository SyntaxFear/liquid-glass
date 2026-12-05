import { createFileRoute } from '@tanstack/react-router'

import { docHead } from '#/site/doc-head'
import { DocArticle } from '#/site/doc-page'
import { arrive, loadPage } from '#/site/pages'

export const Route = createFileRoute('/{-$locale}/docs/')({
  loader: (to) => arrive(to, loadPage('introduction', to.context.locale)),
  head: ({ params }) => docHead('introduction', params.locale, '/docs'),
  component: () => <DocArticle slug="introduction" locale={Route.useRouteContext().locale} />,
})
