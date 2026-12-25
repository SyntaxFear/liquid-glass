// The docs as modules, a page at a time. content.ts holds every text in both languages and the
// demos import the whole kit: together they were most of what every page loaded, the landing page
// too. So the site never imports content.ts. This plugin reads it while the site is built and
// serves its parts (made in src/docs/site-data.ts):
//   virtual:docs/nav                     names and links: what every page has in its menus
//   virtual:docs/page/<locale>/<slug>    one page in one language, with its demos and their source
//   virtual:docs/releases/<locale>       the changelog
//   virtual:docs/table/<locale>          where the two above are
//   virtual:docs/prompt/<locale>/<slug>  the prompt of a component for a coding agent (`prompt`), and what it asks for (`task`)
//   virtual:docs/needs/<locale>         what each component is for, in that language and in English: the landing page finds one by it
//   virtual:docs/entries                 how to get at the table: it is long, and the landing page needs it only once a link is reached for
//   virtual:docs/tiles                   the demo of each component, for the page of all of them
// In the browser entries, table and tiles are lazy imports. On the server they are all there: nothing is
// waited for while a page is rendered, and there is no import() that Rolldown could cut the server
// bundle at (it once made a circle of chunks out of one: "__exportAll is not a function").
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'

import { shownDemo } from './shown'
import { SLUGS, demosOf, heroes, navData, sitePage, sitePrompt, siteNeeds, siteReleases } from '../src/docs/site-data'
import { LOCALES, type Locale } from '../src/site/i18n'

const ROOT = join(import.meta.dirname, '..')
const NAME = 'virtual:docs/'
const json = (v: unknown) => JSON.stringify(v)
const demo = (id: string) => join(ROOT, `src/docs/demos/${id}.tsx`)

const entriesOf = (l: Locale) => [...SLUGS.map((s) => [s, `${NAME}page/${l}/${s}`]), ['changelog', `${NAME}releases/${l}`]]

/** Blocks that bring a component of the site along: only the pages that have them load it. */
const PARTS: Record<string, [file: string, name: string]> = {
  index: ['src/site/component-grid.tsx', 'ComponentGrid'],
  playground: ['src/site/card-playground.tsx', 'CardPlayground'],
  tempo: ['src/site/tempo.tsx', 'Tempo'],
  prompt: ['src/site/agent-prompt.tsx', 'AgentPrompt'],
}

function pageModule(slug: string, locale: Locale) {
  const page = sitePage(slug, locale)
  const demos = demosOf(page)
  const parts = [...new Set([...page.blocks.map((b) => b.type as string), ...(page.tempo ? ['tempo'] : [])])].filter((t) => t in PARTS)
  return [
    ...demos.map((id, i) => `import Demo${i} from ${json(demo(id))}`),
    ...parts.map((t, i) => `import { ${PARTS[t][1]} as Part${i} } from ${json(join(ROOT, PARTS[t][0]))}`),
    `export const page = ${json(page)}`,
    `export const demos = { ${demos.map((id, i) => `${json(id)}: { Component: Demo${i}, source: ${json(shownDemo(id))} }`).join(', ')} }`,
    `export const parts = { ${parts.map((t, i) => `${t}: Part${i}`).join(', ')} }`,
  ].join('\n')
}

/** `{ key: module }`, by a lazy import in the browser and by a plain one on the server. */
const table = (name: string, rows: string[][], lazy: boolean) =>
  lazy
    ? `export const ${name} = {\n${rows.map(([k, id]) => `${json(k)}: () => import(${json(id)}),`).join('\n')}\n}`
    : `${rows.map(([, id], i) => `import * as ${name}${i} from ${json(id)}`).join('\n')}\nexport const ${name} = { ${rows.map(([k], i) => `${json(k)}: ${name}${i}`).join(', ')} }`

export function docsData(): Plugin {
  /** Each page's own files, and each route's, known once the browser's bundle is written (the server's is built after it): the prerendered page names them in its head. */
  const files: Record<string, string[]> = {}
  return {
    name: 'liquid-glass-docs-data',
    enforce: 'pre',
    resolveId: (id) => (id.startsWith(NAME) ? `\0${id}` : undefined),
    load(id) {
      if (!id.startsWith(`\0${NAME}`)) return
      const [what, locale, slug] = id.slice(NAME.length + 1).split('/')
      const browser = this.environment.name === 'client'
      switch (what) {
        case 'nav':
          return `export default ${json(navData())}`
        case 'page':
          // (Its code stands in the module as text: written anew, it is served anew.)
          for (const id of demosOf(sitePage(slug, locale as Locale))) this.addWatchFile(demo(id))
          return pageModule(slug, locale as Locale)
        case 'prompt':
          return Object.entries(sitePrompt(slug, locale as Locale)).map(([k, v]) => `export const ${k} = ${json(v)}`).join('\n')
        case 'needs':
          return `export const needs = ${json(siteNeeds(locale as Locale))}`
        case 'releases':
          return `export const releases = ${json(siteReleases(locale as Locale))}`
        case 'table':
          return table('entries', entriesOf(locale as Locale), browser)
        case 'entries':
          return `${table('table', LOCALES.map((l) => [l, `${NAME}table/${l}`]), browser)}\nexport const files = ${json(browser ? {} : files)}`
        case 'tiles':
          return table('tiles', Object.entries(heroes()).map(([s, id]) => [s, demo(id)]), browser)
      }
    },
    generateBundle(_, bundle) {
      if (this.environment.name !== 'client') return
      const chunks = Object.values(bundle).filter((c) => c.type === 'chunk')
      const byFile = new Map(chunks.map((c) => [c.fileName, c]))
      const leaked = chunks.find((c) => c.moduleIds.some((m) => m.endsWith('/src/docs/content.ts')))
      if (leaked) this.error(`src/docs/content.ts got into the browser (${leaked.fileName}): every page would load all the docs. Import from src/docs/nav.ts, or take what is missing into src/docs/site-data.ts.`)
      const reach = (file: string, into: Set<string>) => {
        if (into.has(file) || !byFile.has(file)) return into
        into.add(file)
        for (const f of byFile.get(file)!.imports) reach(f, into)
        return into
      }
      const fileOf = (id: string) => {
        const chunk = chunks.find((c) => c.facadeModuleId === `\0${id}`) ?? chunks.find((c) => c.moduleIds.includes(`\0${id}`))
        return chunk ? chunk.fileName : this.error(`no file for ${id}`)
      }
      for (const c of chunks) for (const m of c.moduleIds) {
        const route = /[\\/]src[\\/]routes[\\/](.+)\.tsx\?tsr-split=component/.exec(m)
        if (route) files[`route/${route[1].replaceAll('\\', '/')}`] = [...reach(c.fileName, new Set())].map((f) => `/${f}`)
      }
      for (const l of LOCALES) for (const [slug, id] of entriesOf(l)) files[`${l}/${slug}`] = [...reach(fileOf(id), reach(fileOf(`${NAME}table/${l}`), new Set()))].map((f) => `/${f}`)
    },
  }
}

/**
 * The labs (/dialog-lab, /tune …) answer with a 404 outside `pnpm dev`, but their files are routes, and
 * what a route's file does at its top goes into the script every page starts with: the engine and half
 * the kit came along. A build takes the 404 alone.
 */
export function withoutLabs(): Plugin {
  const GUARD = 'if (!import.meta.env.DEV) throw notFound()'
  return {
    name: 'liquid-glass-without-labs',
    apply: 'build',
    enforce: 'pre',
    load(id) {
      if (!/[\\/]src[\\/]routes[\\/].*(-lab|[\\/]tune)\.tsx$/.test(id)) return
      const source = readFileSync(id, 'utf8')
      const path = /createFileRoute\('([^']+)'\)/.exec(source)?.[1]
      if (!path || !source.includes(GUARD)) return
      return `import { createFileRoute, notFound } from '@tanstack/react-router'\nexport const Route = createFileRoute('${path}')({ beforeLoad: () => { throw notFound() } })`
    },
  }
}
