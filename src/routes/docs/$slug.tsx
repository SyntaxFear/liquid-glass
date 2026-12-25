import { createFileRoute, notFound } from '@tanstack/react-router'

import { docHead } from '#/site/doc-head'
import { DocArticle } from '#/site/doc-page'
import { arrive, hasPage, loadPage } from '#/site/pages'

export const Route = createFileRoute('/docs/$slug')({
  loader: async (to) => {
    const { slug } = to.params
    if (!hasPage(slug) || slug === 'introduction') throw notFound()
    await arrive(to, loadPage(slug))
    return { slug }
  },
  head: ({ params }) => docHead(params.slug, `/docs/${params.slug}`),
  component: DocRoute,
})

function DocRoute() {
  const { slug } = Route.useLoaderData()
  return <DocArticle slug={slug} />
}
