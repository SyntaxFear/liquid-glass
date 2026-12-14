import { Outlet, createFileRoute } from '@tanstack/react-router'

import { DocsShell } from '#/site/doc-page'

export const Route = createFileRoute('/docs')({
  component: DocsLayout,
})

function DocsLayout() {
  return (
    <DocsShell>
      <Outlet />
    </DocsShell>
  )
}
