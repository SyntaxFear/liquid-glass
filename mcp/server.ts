#!/usr/bin/env node
// The kit's MCP server. A coding agent starts it and talks to it over stdin and stdout; all it knows is
// in data.json beside it (scripts/build-mcp.ts), so it answers without a network and reads nothing of the project.
// Its tools are listed for people in src/docs/agents.ts: change the two together.
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { McpServer, ResourceTemplate, completable } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import * as z from 'zod/v4'

import { screenPrompt } from '../src/docs/screens.ts'
import { checker } from './check.ts'
import type { Component, Data } from './data.ts'
import { finder } from './find.ts'
import { renew } from './renew.ts'

const data: Data = JSON.parse(readFileSync(new URL('./data.json', import.meta.url), 'utf8'))
const find = finder(data.components)
const check = checker(data)

const text = (body: string) => ({ content: [{ type: 'text' as const, text: body }] })
const failed = (body: string) => ({ ...text(body), isError: true })

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
/** By any of its names: `date-picker`, `GlassDatePicker`, `Date Picker`, or a part of it (`GlassDialogTitle`). */
function byName(name: string): Component | undefined {
  const k = key(name)
  const file = Object.keys(data.exports).find((f) => f !== 'index' && data.exports[f].some((x) => key(x) === k))
  return data.components.find((c) => [c.slug, c.name, c.title].some((n) => key(n) === k)) ?? data.components.find((c) => key(`Glass${c.title}`) === k) ?? data.components.find((c) => c.file === file)
}
const unknown = (name: string) => {
  const close = find(name, 3).map((f) => `\`${f.component.slug}\``)
  return failed(`There is no component "${name}".${close.length ? ` Close to it: ${close.join(', ')}.` : ''} list_components has them all.`)
}

const about = (c: Component) =>
  [
    `### ${c.name} (\`${c.slug}\`)`,
    c.signature || c.description,
    `Use it for:\n${c.use.map((u) => `- ${u}`).join('\n')}`,
    `Not for:\n${c.avoid.map((u) => `- ${u}`).join('\n')}`,
    `Import: \`import { ${c.name} } from '@/components/liquid-glass/${c.file}'\``,
  ].join('\n\n')

/** A page without its longer examples: what each part of it says stays, and so do Usage and the props. */
const brief = (page: string) =>
  page
    .replace(/^## Examples\n[\s\S]*?(?=^## )/m, '')
    .split(/^(?=## )/m)
    .map((part) => (/^## (Usage|API reference)/.test(part) ? part : part.replace(/^```\w*\n[\s\S]*?^```$/gm, (code) => (code.split('\n').length > 16 ? '(A longer example: `examples: true` brings it.)' : code))))
    .join('')

/** The registry's JSON of the items as files, for a machine that cannot reach the site: the same content, so the CLI does the same with it. */
let folder: string | undefined
function local(item: string) {
  folder ??= mkdtempSync(join(tmpdir(), 'liquid-glass-'))
  const { json } = data.items.find((i) => i.name === item)!
  const path = join(folder, `${item}.json`)
  writeFileSync(path, JSON.stringify({ ...json, files: json.files.map((f) => ({ ...f, content: data.files[f.path] })) }))
  return path
}
const quoted = (path: string) => (/[^\w./\\:-]/.test(path) ? `"${path}"` : path)

function installOf(items: string[], packages: string[] = []) {
  const cli = `npx shadcn@${data.shadcn}`
  const more = packages.length ? [`npm install ${packages.join(' ')}`] : []
  const block = (lines: string[]) => `\`\`\`bash\n${lines.join('\n')}\n\`\`\``
  return [
    'Run it in the folder of the project (`package.json`), all in one run:',
    block([...more, `${cli} add ${items.map((i) => `${data.site}/r/${i}.json`).join(' ')} --overwrite`]),
    'If that address cannot be reached, the same files from this machine:',
    block([`${cli} add ${items.map((i) => quoted(local(i))).join(' ')} --overwrite`]),
    `No \`components.json\` in the project yet? First \`${cli} init -d\`. It needs React 19, Tailwind CSS 4.1 or newer and an \`@/\` alias. Keep \`--overwrite\`: without a terminal the CLI's question would stop it, and the kit's files share parts that must be of one version. Never edit the files it writes.`,
  ].join('\n\n')
}

const slugs = data.components.map((c) => c.slug)
const readOnly = { readOnlyHint: true, openWorldHint: false } as const

function createServer() {
  const server = new McpServer(
    { name: 'liquid-glass', title: 'Liquid Glass UI', version: data.version },
    {
      instructions:
        'Liquid Glass UI: glass React components, installed as real files. For anything a screen is made of (buttons, fields, menus, tables, charts, chat): find_component with the need in plain words, get_component before writing a line, get_install for what is missing, check_code on what you wrote. For a whole screen read get_guide "layout" first. Never write glass of your own and never edit the installed files.',
    },
  )

  server.registerTool(
    'find_component',
    {
      title: 'Find a component',
      description: 'Finds the Liquid Glass component for a need. Say in English what the visitor does ("pick one of three delivery options"), not only a name. Returns the best matches, each with what it is for, what it is not for and its import.',
      inputSchema: z.object({ need: z.string().min(1).describe('What it is for, in plain words'), limit: z.number().int().min(1).max(10).optional().describe('How many matches; 4 by default') }),
      annotations: readOnly,
    },
    async ({ need, limit }) => {
      const found = find(need, limit ?? 4)
      if (!found.length) return text(`Nothing in the kit fits "${need}". Say it in other words, or look through list_components. If it is not there, use a plain element and tell the user.`)
      return text([`For "${need}", the best match first. Read "Not for" before you choose; then get_component.`, ...found.map((f) => about(f.component)), 'None of them? Say it in other words, or look through list_components.'].join('\n\n'))
    },
  )

  server.registerTool(
    'list_components',
    {
      title: 'List the components',
      description: 'Every component of Liquid Glass UI by kind, one line each.',
      inputSchema: z.object({ kind: z.string().optional().describe('Only the kinds whose name contains this, for example "forms"') }),
      annotations: readOnly,
    },
    async ({ kind }) => {
      const kinds = [...new Set(data.components.map((c) => c.kind))]
      const wanted = kinds.filter((k) => !kind || k.toLowerCase().includes(kind.toLowerCase()))
      if (!wanted.length) return failed(`No kind "${kind}". There are: ${kinds.join(', ')}.`)
      return text(wanted.map((k) => [`## ${k}`, ...data.components.filter((c) => c.kind === k).map((c) => `- \`${c.slug}\` ${c.name}: ${c.signature || c.description}`)].join('\n')).join('\n\n'))
    },
  )

  server.registerTool(
    'get_component',
    {
      title: 'Read a component',
      description: 'The whole page of one component: when to use it, how it is called, examples, every prop with its default, accessibility. Read it before you use the component: props are not to be guessed. Text, data and links in the examples are samples.',
      inputSchema: z.object({ name: z.string().min(1).describe('"date-picker", "GlassDatePicker" or a part such as "GlassDialogTitle"'), examples: z.boolean().optional().describe('true by default. false leaves out the longer examples: enough when you read several components at once') }),
      annotations: readOnly,
    },
    async ({ name, examples }) => {
      const c = byName(name)
      if (!c) return unknown(name)
      const page = data.pages[c.slug]
      return text(examples === false ? brief(page) : page)
    },
  )

  server.registerTool(
    'get_install',
    {
      title: 'Install components',
      description: 'The commands that install one or several components with everything they are made of. Name all you need at once. It installs nothing by itself.',
      inputSchema: z.object({ components: z.array(z.string().min(1)).min(1).max(40).describe('["tabs", "GlassDialog"], or ["all"] for the whole kit') }),
      annotations: readOnly,
    },
    async ({ components }) => {
      if (components.some((c) => /^(all|liquid-?glass)$/i.test(c.trim()))) return text(installOf(['liquid-glass']))
      const found = components.map((name) => ({ name, c: byName(name) }))
      const missing = found.find((f) => !f.c)
      if (missing) return unknown(missing.name)
      const items = [...new Set(found.map((f) => f.c!.item))]
      const imports = [...new Set(found.map((f) => f.c!))].map((c) => `import { ${c.name} } from '@/components/liquid-glass/${c.file}'`)
      return text([installOf(items), `Then:\n\n\`\`\`tsx\n${imports.join('\n')}\n\`\`\``].join('\n\n'))
    },
  )

  server.registerTool(
    'get_guide',
    {
      title: 'Read a guide',
      description: 'What holds for all components. "start": the rules and the way to work. "choosing": which one when two come close. "setup": preparing a project, Next.js, tests, other libraries. "layout": building a whole screen; read it before one.',
      inputSchema: z.object({ topic: z.enum(Object.keys(data.guides) as [string, ...string[]]).optional().describe('"start" by default') }),
      annotations: readOnly,
    },
    async ({ topic }) => text(data.guides[topic ?? 'start']),
  )

  server.registerTool(
    'check_code',
    {
      title: 'Check code',
      description: 'Reads the text of a file that uses the kit and names wrong or missing imports, the usual mistakes, and what has to be installed for it. Run it on each file you wrote, before the type check of the project.',
      inputSchema: z.object({ code: z.string().min(1).max(400_000).describe('The whole file, imports included') }),
      annotations: readOnly,
    },
    async ({ code }) => {
      const { problems, items } = check(code)
      const errors = problems.filter((p) => p.level === 'error').length
      const lines = problems.map((p) => `- line ${p.line}, ${p.level === 'error' ? 'wrong' : 'look at'}: ${p.text}`)
      return text(
        [
          problems.length ? `${errors ? `${errors} to put right` : 'Nothing wrong'}${problems.length > errors ? `, ${problems.length - errors} to look at` : ''}:\n\n${lines.join('\n')}` : 'Nothing found: the imports, the names, the props that are often confused, glass on glass and icons without a name are in order. What it does not see are the types: now the type check and the build of the project, the keyboard, dark mode and a screen 390 px wide.',
          ...(items.length ? [`It uses ${items.map((i) => `\`${i}\``).join(', ')}. For any that is not in \`components/liquid-glass/\` yet: get_install.`] : []),
        ].join('\n\n'),
      )
    },
  )

  server.registerPrompt(
    'add_component',
    {
      title: 'Add a component',
      description: 'Everything an agent needs to add one component well.',
      argsSchema: z.object({ component: completable(z.string().describe('For example "tabs"'), (v) => slugs.filter((s) => s.includes(v.toLowerCase())).slice(0, 50)), what: z.string().optional().describe('What it is for in your app') }),
    },
    ({ component, what }) => {
      const c = byName(component)
      if (!c) throw new Error(`There is no component "${component}"`)
      const prompt = data.prompts[c.slug]
      return { messages: [{ role: 'user' as const, content: { type: 'text' as const, text: what ? `${what}${prompt.slice(prompt.indexOf('\n'))}` : prompt } }] }
    },
  )

  server.registerPrompt(
    'build_screen',
    { title: 'Build a screen', description: 'A whole screen out of the kit: what it is for, in a sentence or two.', argsSchema: z.object({ what: z.string().min(1).describe('For example "a settings page with profile and notifications"') }) },
    ({ what }) => ({ messages: [{ role: 'user' as const, content: { type: 'text' as const, text: screenPrompt({ ask: what, parts: [], use: [] }) } }] }),
  )

  server.registerResource(
    'docs',
    new ResourceTemplate('liquid-glass://docs/{page}', {
      list: async () => ({ resources: Object.keys(data.pages).map((slug) => ({ uri: `liquid-glass://docs/${slug}`, name: slug, mimeType: 'text/markdown' })) }),
      complete: { page: (v) => Object.keys(data.pages).filter((s) => s.startsWith(v)) },
    }),
    { title: 'Docs', description: 'A page of the docs as Markdown', mimeType: 'text/markdown' },
    async (uri, { page }) => {
      const body = Object.hasOwn(data.pages, String(page)) ? data.pages[String(page)] : undefined
      if (body === undefined) throw new Error(`There is no page "${page}"`)
      return { contents: [{ uri: uri.href, mimeType: 'text/markdown', text: body }] }
    },
  )

  return server
}

// (stdout belongs to the protocol. Whoever starts it by hand gets a word on stderr.)
if (process.stdin.isTTY) console.error(`Liquid Glass UI ${data.version}, MCP server. It is waiting for an agent: add it to yours, ${data.site}/docs/ai. Ctrl+C ends it.`)
void serveStdio(createServer)
void renew(fileURLToPath(import.meta.url), data.version, `${data.site}/mcp.json`)
