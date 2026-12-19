// Builds the MCP server (mcp/) as a package: the server in one file with nothing to install beside it,
// and data.json, everything it knows, taken from the same source as the docs. It goes to mcp/dist, and
// packed to .output/public/mcp.tgz once the site has been built, where `npx` fetches it.
//   node scripts/build-mcp.ts      (after `vite build` in `pnpm build`; alone: `pnpm mcp`)
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { build } from 'vite'

import type { Component, Data } from '../mcp/data.ts'
import { MCP_PACKAGE } from '../src/docs/agents.ts'
import { CATALOG, PAGES, REGISTRY, RELEASES, pageBySlug } from '../src/docs/content.ts'
import { KINDS } from '../src/docs/kinds.ts'
import { promptFor } from '../src/docs/prompts.ts'
import { REPO_URL, SHADCN_VERSION, SITE_ORIGIN } from '../src/site/config.ts'
import { RULES, pageToMarkdown, registryItem } from './ai-files.ts'
import { ROOT, read } from './shown.ts'

const DIST = join(ROOT, 'mcp/dist')
const KIT = 'src/components/liquid-glass/'

/** The whole version, patch and all: a package has no other. */
const VERSION = RELEASES[0].version

/** A file as an import names it: `glass-button`, `controls/Switch`. */
const nameOf = (path: string) => relative(KIT, path).replace(/\.tsx?$/, '')

/** The names a file exports. */
function exportsOf(source: string) {
  const names = [...source.matchAll(/^export (?:declare )?(?:async )?(?:const|let|function\*?|class|type|interface|enum) (\w+)/gm)].map((m) => m[1])
  for (const [, list] of source.matchAll(/^export (?:type )?\{([^}]*)\}/gm))
    for (const part of list.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '').split(',')) {
      const name = part.trim().replace(/^type\s+/, '').split(/\s+as\s+/).at(-1)
      if (name) names.push(name)
    }
  return [...new Set(names)]
}

/** One section of the skill, which says some things best. */
function skillSection(from: string, to: string) {
  const skill = read('skills/liquid-glass/SKILL.md')
  const [a, b] = [skill.indexOf(from), skill.indexOf(to)]
  if (a < 0 || b < a) throw new Error(`[mcp] the skill has no section from "${from}" to "${to}"`)
  return skill.slice(a, b).trim()
}

/** The skill's way of working and the rules of the docs, said with this server's tools in place of files and addresses. */
function startGuide() {
  let guide = [`# Liquid Glass UI ${VERSION}`, skillSection('## The way to work', 'If the `liquid-glass` MCP server is connected'), RULES].join('\n\n')
  const say = (from: string | RegExp, to: string) => {
    const said = guide.replace(from, to)
    if (said === guide) throw new Error(`[mcp] the start guide no longer says ${from}`)
    guide = said
  }
  say('in the table below, by what the visitor does with it', 'with `find_component`, by what the visitor does with it (`list_components` has them all)')
  say('`references/components/<item>.md`', 'its page with `get_component`')
  say('all in one run', 'all in one run: `get_install` gives the command')
  say('against "Before you finish"', 'with `check_code`, for a whole screen against "Before you finish" of `get_guide` "layout"')
  say(/The components, one verb each: .*? Pick by the verb; they never overlap\. Most take/, 'Most components take')
  say(`read ${SITE_ORIGIN}/docs/layout.md first`, 'read `get_guide` "layout" first')
  return guide
}

export function mcpData(): Data {
  const files: Data['files'] = {}
  const items = REGISTRY.map((r) => {
    const { files: its, ...json } = registryItem(r)
    for (const f of its) files[f.path] = f.content
    return { name: r.name, json: { ...json, files: its.map(({ content: _, ...f }) => f) } }
  })
  const exports = Object.fromEntries(Object.entries(files).filter(([path]) => /\.tsx?$/.test(path)).map(([path, source]) => [nameOf(path), exportsOf(source)]))
  const components = CATALOG.map((p): Component => {
    const item = p.blocks.find((b) => b.type === 'install')!.item
    const when = p.blocks.flatMap((b) => (b.type === 'when' ? [b] : []))
    // The file that has the export: the item's own, or the first that knows the name (GlassTypography is a page, its parts are the exports).
    const own = REGISTRY.find((r) => r.name === item)!.entries
    const home = own.find((f) => exports[nameOf(f)]?.includes(p.name!)) ?? own[0]
    const props = p.blocks.flatMap((b) => (b.type === 'props' ? b.rows.map((r) => r.name) : []))
    // (A field takes the browser's own `onChange` as well.)
    const field = /Input$|Textarea|NativeSelect|EditableText|Group$/.test(p.name!)
    return {
      slug: p.slug,
      name: exports[nameOf(home)].includes(p.name!) ? p.name! : exports[nameOf(home)].find((n) => n.startsWith('Glass'))!,
      title: p.title,
      kind: KINDS.find((k) => k.pages.includes(p.slug))!.title,
      verb: p.verb!,
      signature: p.signature ?? '',
      description: p.description,
      use: when.flatMap((w) => w.use.map((u) => u)),
      avoid: when.flatMap((w) => w.avoid.map((u) => u)),
      file: nameOf(home),
      item,
      ...(!field && props.some((n) => /\bonValueChange\b/.test(n)) && !props.some((n) => /\bonChange\b/.test(n)) ? { valueChange: true } : {}),
    }
  })
  return {
    version: VERSION,
    site: SITE_ORIGIN,
    shadcn: SHADCN_VERSION,
    components,
    items,
    files,
    exports,
    pages: Object.fromEntries(PAGES.map((p) => [p.slug, pageToMarkdown(p)])),
    prompts: Object.fromEntries(CATALOG.map((p) => [p.slug, promptFor(p.slug)])),
    guides: {
      start: startGuide(),
      choosing: skillSection('### When two come close', '## Install'),
      setup: pageToMarkdown(pageBySlug('installation')!),
      layout: pageToMarkdown(pageBySlug('layout')!),
    },
  }
}

rmSync(DIST, { recursive: true, force: true })
mkdirSync(DIST, { recursive: true })
await build({
  configFile: false,
  root: ROOT,
  logLevel: 'warn',
  publicDir: false,
  ssr: { noExternal: true, target: 'node' },
  build: { ssr: 'mcp/server.ts', outDir: DIST, emptyOutDir: false, target: 'node20', minify: false, rolldownOptions: { output: { entryFileNames: 'server.mjs', codeSplitting: false } } },
})
const server = readFileSync(join(DIST, 'server.mjs'), 'utf8')
// Whoever runs it has nothing but these files: an import of anything but Node's own would only fail there.
const outside = [...server.matchAll(/^import (?:[^'"]*from )?["']([^'"]+)["']/gm)].map((m) => m[1]).filter((s) => !s.startsWith('node:'))
if (outside.length) throw new Error(`[mcp] server.mjs still imports ${outside.join(', ')}`)
if (!server.startsWith('#!')) writeFileSync(join(DIST, 'server.mjs'), `#!/usr/bin/env node\n${server}`)

const data = mcpData()
writeFileSync(join(DIST, 'data.json'), JSON.stringify(data))
writeFileSync(
  join(DIST, 'package.json'),
  JSON.stringify({ name: 'liquid-glass-mcp', version: VERSION, description: 'MCP server of Liquid Glass UI: finds the component, reads its docs, installs it and checks the code.', type: 'module', license: 'MIT', homepage: `${SITE_ORIGIN}/docs/mcp`, repository: { type: 'git', url: `git+${REPO_URL}.git` }, bin: { 'liquid-glass-mcp': 'server.mjs' }, files: ['server.mjs', 'data.json'], engines: { node: '>=20' } }, null, 2),
)
writeFileSync(
  join(DIST, 'README.md'),
  `# Liquid Glass UI, MCP server\n\nFinds the component for a need, reads its docs, gives the install command and checks the code, as tools for a coding agent. It runs on your computer with the whole of the docs inside: no account, no key. The one thing it asks the site is whether there is a newer version.\n\nHow each agent takes it: ${SITE_ORIGIN}/docs/ai\n\nWhat it can do: ${SITE_ORIGIN}/docs/mcp\n\nMIT. It holds the source of the components, with the notices they carry.\n`,
)
copyFileSync(join(ROOT, 'LICENSE'), join(DIST, 'LICENSE'))
const packed: { filename: string; size: number }[] = JSON.parse(execFileSync('npm', ['pack', '--json', '--pack-destination', DIST], { cwd: DIST, encoding: 'utf8', shell: process.platform === 'win32' }))
renameSync(join(DIST, packed[0].filename), join(DIST, 'mcp.tgz'))
const site = join(ROOT, '.output/public')
if (existsSync(site)) {
  copyFileSync(join(DIST, 'mcp.tgz'), join(site, new URL(MCP_PACKAGE).pathname))
  // (mcp/renew.ts asks for it.)
  writeFileSync(join(site, 'mcp.json'), JSON.stringify({ version: VERSION }))
}
console.log(`[mcp] ${data.components.length} components, ${Object.keys(data.pages).length} pages, ${(packed[0].size / 1024).toFixed(0)} kB packed: mcp/dist/mcp.tgz${existsSync(site) ? ' and the site' : ''}`)
