import { createFileRoute } from '@tanstack/react-router'

import { CATALOG } from '#/docs/nav'
import { CHANGE_KINDS, type ChangeKind } from '#/docs/versions'
import { ChangelogPage, type ChangelogSearch } from '#/site/changelog'
import { DocsShell } from '#/site/doc-page'
import { SITE_ORIGIN, canonical, shareMeta } from '#/site/config'
import { arrive, fileLinks, loadReleases } from '#/site/pages'
import { UI } from '#/site/ui'

export const Route = createFileRoute('/changelog')({
  validateSearch: (s: Record<string, unknown>): ChangelogSearch => ({
    kind: CHANGE_KINDS.includes(s.kind as ChangeKind) ? (s.kind as ChangeKind) : undefined,
    c: CATALOG.some((p) => p.slug === s.c) ? (s.c as string) : undefined,
  }),
  loader: (to) => arrive(to, loadReleases()),
  head: () => {
    const t = UI.changelog
    const title = `${t.title} — Liquid Glass UI`
    return {
      meta: [{ title }, { name: 'description', content: t.description }, { property: 'og:title', content: title }, { property: 'og:description', content: t.description }, ...shareMeta('/changelog')],
      links: [canonical('/changelog'), { rel: 'alternate', type: 'text/markdown', href: `${SITE_ORIGIN}/changelog.md` }, ...fileLinks('changelog', 'route/changelog')],
    }
  },
  component: Changelog,
})

function Changelog() {
  const search = Route.useSearch()
  return (
    <DocsShell>
      <ChangelogPage search={search} />
    </DocsShell>
  )
}
