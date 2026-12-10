import { createFileRoute, notFound } from '@tanstack/react-router'

import { docHead } from '#/site/doc-head'
import { DocArticle } from '#/site/doc-page'
import { arrive, hasPage, loadPage } from '#/site/pages'

export const Route = createFileRoute('/{-$locale}/docs/$slug')({
  loader: async (to) => {
    const { slug } = to.params
    if (!hasPage(slug) || slug === 'introduction') throw notFound()
    await arrive(to, loadPage(slug, to.context.locale))
    return { slug }
  },
  head: ({ params }) => docHead(params.slug, params.locale, `/docs/${params.slug}`),
  component: DocRoute,
})

function DocRoute() {
  const { slug } = Route.useLoaderData()
  const { locale } = Route.useRouteContext()
  return <DocArticle slug={slug} locale={locale} />
}
