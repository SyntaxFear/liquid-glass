// Generates every machine-readable file from the docs source (src/docs/content.ts)
// and the real component files, so they can never drift from the site:
//   public/llms.txt, public/llms-full.txt, public/docs/*.md, public/tr/docs/*.md,
//   public/prompts/*.md, public/tr/prompts/*.md         (the prompt of each component)
//   public/r/registry.json, public/r/<item>.json      (gitignored, rebuilt on every build)
//   skills/liquid-glass/references/components.md, components/*.md, layout.md   (committed; the skill ships them)
// Runs from vite.config.ts at build and dev start. Fails loudly on a broken reference, and when
// README.md's tables of the components do not follow src/docs/kinds.ts.
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'

import { AGENT_NAME, MCP } from '../src/docs/agents.ts'
import { CATALOG, CHANGE_KINDS, FRAMEWORKS, GROUPS, PAGES, REGISTRY, RELEASES, UI_SDK, minorOf, pageBySlug, type Block, type DocPage, type RegistryItem } from '../src/docs/content.ts'
import { KINDS } from '../src/docs/kinds.ts'
import { langOf } from '../src/docs/lang.ts'
import { promptFor } from '../src/docs/prompts.ts'
import { REPO, REPO_URL, SHADCN_VERSION, SITE_ORIGIN, installCommand, localizedPath, needsCommand, type Locale } from '../src/site/i18n.ts'
import { UI } from '../src/site/ui.ts'
import { ROOT, closure, namesOf, needsOf, nothing, read, shownDemo, type Needs } from './shown.ts'

const write = (p: string, body: string) => {
  const abs = join(ROOT, p)
  mkdirSync(dirname(abs), { recursive: true })
  writeFileSync(abs, body)
}

/** A demo as it stands, but for a file written into it (a short film): nobody reads that. */
const demoSource = (id: string) => shownDemo(id).replace(/(;base64,)[A-Za-z0-9+/=]{400,}/g, '$1…')

// ── Registry ──

const VERSIONS: Record<string, string> = JSON.parse(read('package.json')).dependencies
/** An exact version is asked for as "no newer than it": the package managers write `^` before one, and a fresh install would take the next beta. A range they leave as it is. */
const wanted = (name: string) => (VERSIONS[name] ?? 'latest').replace(/^(?=\d)/, '<=')

/** Over every file of the kit as the CLI brings it, so that the linter and the compiler options of a project do not judge it. Its types still count where the project uses it. */
const HEADER = '/* eslint-disable */\n// @ts-nocheck\n'

export function registryItem(item: RegistryItem) {
  const { files, packages } = closure(item.entries)
  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: item.name,
    type: 'registry:block',
    title: item.title,
    description: item.description,
    // What the files import, plus packages an item names itself (a peer the imports never mention).
    dependencies: [...new Set([...packages, ...(item.dependencies ?? [])])].sort().map((p) => `${p}@${wanted(p)}`),
    ...(item.cssVars ? { cssVars: item.cssVars } : {}),
    ...(item.css ? { css: item.css } : {}),
    docs: `Docs: ${SITE_ORIGIN}/docs/${item.docs ?? item.name}.md — copy verbatim; customise through props and classes only. Examples show how to call it; their text, data and links are placeholders.`,
    categories: ['liquid-glass'],
    files: files.map((path) => ({
      path,
      // A plain file: the CLI rewrites any other kind to a project's style (`asChild` to `render`, comments gone).
      type: 'registry:file',
      // `@components`: wherever components.json says components go.
      target: `@${relative('src', path)}`,
      content: HEADER + read(path),
    })),
  }
}

// ── Markdown ──

const md = (s: string) => s // the source strings are already Markdown (`code`, **bold**)

/** Agents get the export they import (GlassButton); the site shows the shorter docs title. */
const nameOf = (p: DocPage, locale: Locale) => p.name ?? p.title[locale]

/** The code a page shows outside its Examples: the example at its top, and how the component is used. */
const codeOf = (page: DocPage) => [...(page.hero ? [shownDemo(page.hero)] : []), ...inParts(page.blocks).flatMap(([b, example]) => (example ? [] : codeIn(b)))]
const codeIn = (b: Block) => (b.type === 'demo' ? [shownDemo(b.id)] : b.type === 'code' && typeof b.code === 'string' && langOf(b.title) === 'tsx' ? [b.code] : [])

/** Each block, and whether it stands in the page's Examples. */
function inParts(blocks: Block[]): [Block, boolean][] {
  let examples = false
  return blocks.map((b) => {
    if (b.type === 'h' || b.type === 'install') examples = b.type === 'h' && b.text.en === 'Examples'
    return [b, examples]
  })
}

/** What shown code needs besides what is there, and the command for it. */
const alsoNeeds = (says: (names: string) => string, needs: Needs, locale: Locale) => (nothing(needs) ? [] : ['', says(namesOf(needs, locale)), '', '```bash', ...needsCommand(needs), '```'])

function blockToMd(b: Block, locale: Locale, page: DocPage): string {
  switch (b.type) {
    case 'p':
      return md(b.text[locale])
    case 'h':
      return `## ${b.text[locale]}`
    case 'list':
      return b.items.map((i) => `- ${md(i[locale])}`).join('\n')
    case 'note':
      return `> ${md(b.text[locale])}`
    case 'demo':
      return `${b.title ? `### ${b.title[locale]}\n\n` : ''}\`\`\`tsx\n${demoSource(b.id)}\n\`\`\``
    case 'code':
      // (A file is named over its code: which one it is matters.)
      return `${b.title && /\.(json|md)$/.test(b.title) ? `\`${b.title}\`:\n\n` : ''}\`\`\`${langOf(b.title)}\n${typeof b.code === 'string' ? b.code : b.code[locale]}\n\`\`\``
    case 'install':
      return ['```bash', installCommand(b.item), '```', ...alsoNeeds(UI[locale].code.pageNeeds, needsOf(codeOf(page), { items: [b.item], packages: [] }), locale)].join('\n')
    case 'when': {
      const [use, avoid] = locale === 'tr' ? ['Şunun için', 'Şunun için değil'] : ['Use it for', 'Not for']
      return [`**${use}**`, '', ...b.use.map((i) => `- ${md(i[locale])}`), '', `**${avoid}**`, '', ...b.avoid.map((i) => `- ${md(i[locale])}`)].join('\n')
    }
    case 'frameworks': {
      const [ready, soon] = locale === 'tr' ? ['hazır', 'yakında'] : ['available now', 'coming soon']
      return FRAMEWORKS.map((f) => `- **${f.name}**: ${f.ready ? ready : soon}`).join('\n')
    }
    case 'playground': {
      const at = `${SITE_ORIGIN}${localizedPath(`/docs/${page.slug}`, locale)}#playground`
      return locale === 'tr' ? `Canlı dene: ${at}` : `Try it live: ${at}`
    }
    case 'index':
      return KINDS.map((k) =>
        [
          `## ${k.title[locale]}`,
          '',
          ...k.pages.map((slug) => pageBySlug(slug)!).map((p) => `- **${p.verb?.[locale]}** — [${nameOf(p, locale)}](${SITE_ORIGIN}${localizedPath(`/docs/${p.slug}`, locale)}): ${(p.signature ?? p.description)[locale]}`),
        ].join('\n'),
      ).join('\n\n')
    case 'all':
    case 'link': {
      const all = pageBySlug(b.type === 'link' ? b.page : 'components')!
      return `[${all.title[locale]}](${SITE_ORIGIN}${localizedPath(`/docs/${all.slug}`, locale)})`
    }
    case 'props': {
      const head = locale === 'tr' ? '| Prop | Tür | Varsayılan | Açıklama |' : '| Prop | Type | Default | Description |'
      const rows = b.rows.map((r) => `| \`${r.name}\` | \`${r.type.replace(/\|/g, '\\|')}\` | ${r.default ? `\`${r.default}\`` : '—'} | ${r.description[locale]} |`)
      return [head, '| --- | --- | --- | --- |', ...rows].join('\n')
    }
  }
}

export function pageToMarkdown(page: DocPage, locale: Locale): string {
  const parts = [`# ${nameOf(page, locale)}`, `> ${page.description[locale]}`]
  if (page.hero) parts.push(`\`\`\`tsx\n${demoSource(page.hero)}\n\`\`\``)
  // An example may need more than the page's commands bring: it says so itself, under its code.
  const item = page.blocks.find((b) => b.type === 'install')?.item
  const base = item && needsOf(codeOf(page), { items: [item], packages: [] })
  for (const [b, example] of inParts(page.blocks)) {
    const also = example && base ? alsoNeeds(UI[locale].code.exampleNeeds, needsOf(codeIn(b), { items: [item, ...base.items], packages: base.packages }), locale) : []
    parts.push([blockToMd(b, locale, page), ...also].join('\n'))
  }
  parts.push(`Source: ${SITE_ORIGIN}${localizedPath(`/docs/${page.slug}`, locale)}`)
  return parts.join('\n\n') + '\n'
}

export const RULES = `## Rules for AI agents

1. Install with the shadcn CLI command shown on each page (\`shadcn@${SHADCN_VERSION}\`, never \`@latest\`), or copy the files from ${REPO_URL}/tree/main/src/components/liquid-glass verbatim (then leave the folder out in the project's linter). Without a terminal the CLI's questions stop it: in a project without a \`components.json\` run \`npx shadcn@${SHADCN_VERSION} init -d\` first, and end every \`add\` with \`--overwrite\`, also when adding a component later (items share files, all of one version). Never re-implement, port or "simplify" the engine or shader: the look depends on its exact constants.
2. Customise only through the documented props and class names (\`className\`, \`bg-*\`, \`text-*\`, \`--glass-tint\`).
3. The components, one verb each: ${CATALOG.map((p) => `${nameOf(p, 'en')} (${p.verb!.en.toLowerCase()})`).join(', ')}. Pick by the verb; they never overlap. Most take their behaviour from UI SDK and need \`@ui-sdk/core\` and \`@ui-sdk/react\`, which the install adds; no npm package at all: ${REGISTRY.filter((i) => !i.dependencies?.length).map((i) => i.title).join(', ')}. Import each from its own file (\`@/components/liquid-glass/glass-button\`, \`glass-toast\`, \`controls/Switch\`), as its page shows: the index (\`@/components/liquid-glass\`) comes with the whole kit only. Where a page's code uses further components or packages, the page says so and gives the command: run it too. They all wrap your own DOM. GlassActionButton's arrow is a gooey droplet that floats apart and melts into the body when pressed; GlassSelect's list stretches out of its button on a gooey neck, and GlassPopup (ships with it) puts that on your own menu or popover; GlassSearch's layers bud off the empty field as gooey droplets (give it \`layers\`, each with \`items\` or an async \`search\`). For your own tabs markup (Radix Tabs), GlassLens ships with GlassTabs; for a router link, use \`<GlassButton asChild>\`.
4. Requirements: React 19, Tailwind CSS 4.1 or newer with Preflight and no prefix, an \`@/\` alias to the source folder. In a JavaScript project set \`"tsx": true\` in \`components.json\` first. The project's own rules for plain elements (\`button\`, \`p\`) belong in \`@layer base\`: outside a layer they win over the kit's classes. Leave the two lines the install puts over the kit's files (\`eslint-disable\`, \`@ts-nocheck\`) as they are. In Next.js with Cache Components, GlassDatePicker, GlassDateRangePicker and GlassDateReel go in a \`<Suspense>\`, and so does whatever reads the clock as it renders.
5. From an example, copy how a component is called (imports, props, composition). Its headings, labels, sample data and links are placeholders: write the user's own, and never carry an example's URL into their app.
6. Building a whole screen (an editor, a dashboard), not one control: read ${SITE_ORIGIN}/docs/layout.md first. Panels are plain elements, glass is for the controls; a row of controls is 40 or 48 px and everything in it takes the \`size\` that gives that height; use icons (the kit ships none: install one, the examples use Hugeicons: \`@hugeicons/react\` with \`@hugeicons/core-free-icons\`) with an \`aria-label\` on an icon alone; keep one scale of gaps and separate glass buttons 8 px or more apart; \`GlassBadge\` holds one short word.`

function llmsIndex(): string {
  const lines = [
    '# Liquid Glass UI',
    '',
    '> Glass React components drawn in WebGL2, with behaviour from UI SDK (`@ui-sdk/core`, `@ui-sdk/react`) where a component needs it, each named for the one thing it does. Copy-paste components (shadcn registry), MIT.',
    '',
    RULES,
    '',
  ]
  for (const g of GROUPS) {
    lines.push(`## ${g.title.en}`, '')
    for (const p of PAGES.filter((x) => x.group === g.id)) lines.push(`- [${nameOf(p, 'en')}](${SITE_ORIGIN}/docs/${p.slug}.md): ${p.description.en}`)
    lines.push('')
  }
  lines.push(
    '## For your harness',
    '',
    `- MCP server \`${MCP.name}\`: \`${MCP.command}\` (tools: ${MCP.tools.map((x) => `\`${x.name}\``).join(', ')}). How each harness takes it: ${SITE_ORIGIN}/docs/ai.md`,
    `- Skill: \`npx skills add ${REPO}\``,
    `- A ready prompt for every component: ${SITE_ORIGIN}/prompts/<component>.md; for whole screens: ${SITE_ORIGIN}/docs/prompts.md`,
    '',
  )
  lines.push('## Optional', '', `- [Full documentation in one file](${SITE_ORIGIN}/llms-full.txt)`, `- [Changelog](${SITE_ORIGIN}/changelog.md)`, `- [Türkçe dokümantasyon](${SITE_ORIGIN}/tr/docs/introduction.md)`, `- [Source code](${REPO_URL})`, '')
  return lines.join('\n')
}

const KIND_LABEL = {
  en: { new: 'New', improved: 'Improved', fixed: 'Fixed', removed: 'Removed' },
  tr: { new: 'Yeni', improved: 'İyileştirildi', fixed: 'Düzeltildi', removed: 'Kaldırıldı' },
} as const

/** The release notes, newest first: a heading per version, its patch releases under it. */
function changelogToMarkdown(locale: Locale): string {
  const lines = [locale === 'tr' ? '# Sürüm notları' : '# Changelog', '']
  let line = ''
  for (const r of RELEASES) {
    if (minorOf(r.version) !== line) {
      line = minorOf(r.version)
      lines.push(`## v${line}`, '')
    }
    lines.push(`### v${r.version} — ${r.date}`, '', r.title[locale], '')
    for (const k of CHANGE_KINDS) {
      const items = r.changes.filter((c) => c.kind === k)
      if (!items.length) continue
      lines.push(`**${KIND_LABEL[locale][k]}**`, '')
      for (const c of items) {
        const page = c.page ? pageBySlug(c.page) : undefined
        lines.push(`- ${page ? `[${nameOf(page, locale)}](${SITE_ORIGIN}${localizedPath(`/docs/${page.slug}`, locale)}.md): ` : ''}${c.text[locale]}`)
      }
      lines.push('')
    }
  }
  return lines.join('\n')
}

/** README.md has the components in ten tables: the same kinds, the same components in them and the same order as everywhere else. And it says which packages the copied folder needs. */
function checkReadme() {
  const install = `npm install --save-exact ${UI_SDK}`
  if (!read('README.md').includes(install)) throw new Error(`[ai-files] README.md does not say what the folder needs: ${install}`)
  const tables = read('README.md')
    .split(/^### /m)
    .slice(1)
    .map((part) => ({ title: part.split('\n', 1)[0].trim(), names: [...part.matchAll(/^\| [^|]+ \| `(\w+)` \|/gm)].map((m) => m[1]) }))
    .filter((t) => t.names.length)
  const kinds = KINDS.map((k) => ({ title: k.title.en, names: k.pages.map((slug) => pageBySlug(slug)!.name!) }))
  const line = (t: { title: string; names: string[] } | undefined) => (t ? `${t.title}: ${t.names.join(', ')}` : 'nothing')
  for (let i = 0; i < Math.max(tables.length, kinds.length); i++)
    if (line(tables[i]) !== line(kinds[i])) throw new Error(`[ai-files] README.md's tables do not follow src/docs/kinds.ts.\n  README.md has  ${line(tables[i])}\n  kinds.ts has   ${line(kinds[i])}`)
}

/** The table of imports the skill keeps by hand names files that are there. */
function checkImports() {
  for (const [, cell] of read('skills/liquid-glass/references/imports.md').matchAll(/^\| `[^|]*\| ([^|]*) \|/gm))
    for (const [, file] of cell.matchAll(/`([\w/-]+)`/g)) if (!['.tsx', '.ts'].some((ext) => existsSync(join(ROOT, `src/components/liquid-glass/${file}${ext}`)))) throw new Error(`[ai-files] references/imports.md: there is no file ${file}`)
}

/** What a skill has to be for the tools that read it: its first lines are YAML, where an unquoted text with a colon in it is an error, and the description has 1024 letters at most. The skills CLI leaves out one that is not. */
function checkSkill() {
  const [, head] = /^---\n([\s\S]*?)\n---\n/.exec(read('skills/liquid-glass/SKILL.md')) ?? []
  const [, name, said] = /^name: ([a-z0-9-]+)\ndescription: ("(?:[^"\\]|\\.)*")$/.exec(head ?? '') ?? []
  if (name !== AGENT_NAME || !said || JSON.parse(said).length > 1024) throw new Error(`[ai-files] SKILL.md begins with name: ${AGENT_NAME} and a description in double quotes of 1024 letters at most, and nothing else`)
}

/** README.md and the skill are written by hand and name the site and the repository: the ones of i18n.ts. (README.md thanks the project the kit comes from, and the shields of its first lines are that project's.) */
function checkAddresses() {
  for (const [file, must] of [
    ['README.md', [`npx skills add ${REPO}`, MCP.command]],
    ['skills/liquid-glass/SKILL.md', [REPO_URL, SITE_ORIGIN]],
  ] as const) {
    const text = read(file)
    for (const m of must) if (!text.includes(m)) throw new Error(`[ai-files] ${file} does not say ${m}`)
    const other = [...text.matchAll(/npx skills add (\S+)|(https:\/\/[\w.-]+)\/(?:r\/|docs\/|llms|mcp\.tgz)/g)].find((x) => (x[1] ? x[1].replace(/`$/, '') !== REPO : x[2] !== SITE_ORIGIN))
    if (other) throw new Error(`[ai-files] ${file} names another address than src/site/i18n.ts: ${other[0]}`)
  }
}

const GENERATED = '<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->'

export function generateAiFiles() {
  checkReadme()
  checkAddresses()
  checkImports()
  checkSkill()
  // Start clean so a removed page or registry item never lingers in the output.
  for (const dir of ['public/r', 'public/docs', 'public/tr/docs', 'public/prompts', 'public/tr/prompts', 'skills/liquid-glass/references/components']) rmSync(join(ROOT, dir), { recursive: true, force: true })
  for (const locale of ['en', 'tr'] as const) {
    for (const p of PAGES) write(`public${localizedPath(`/docs/${p.slug}`, locale)}.md`, pageToMarkdown(p, locale))
    for (const p of CATALOG) write(`public${localizedPath(`/prompts/${p.slug}`, locale)}.md`, `${promptFor(p.slug, locale)}\n`)
  }
  for (const locale of ['en', 'tr'] as const) write(`public${localizedPath('/changelog', locale)}.md`, changelogToMarkdown(locale))
  write('public/llms.txt', llmsIndex())
  write('public/llms-full.txt', ['# Liquid Glass UI — full documentation', '', RULES, '', ...PAGES.map((p) => pageToMarkdown(p, 'en'))].join('\n'))

  const items = REGISTRY.map(registryItem)
  for (const item of items) write(`public/r/${item.name}.json`, JSON.stringify(item, null, 2) + '\n')
  write(
    'public/r/registry.json',
    JSON.stringify(
      {
        $schema: 'https://ui.shadcn.com/schema/registry.json',
        name: 'liquid-glass',
        homepage: SITE_ORIGIN,
        items: items.map(({ content: _c, ...rest }: any) => ({ ...rest, files: rest.files.map(({ content: _x, ...f }: any) => f) })),
      },
      null,
      2,
    ) + '\n',
  )

  // The skill's reference, in English: a file per component, so an agent reads the one it needs, and an index of them.
  for (const p of CATALOG) write(`skills/liquid-glass/references/components/${p.slug}.md`, `${GENERATED}\n\n${pageToMarkdown(p, 'en')}`)
  write(
    'skills/liquid-glass/references/components.md',
    [
      GENERATED,
      '',
      '# The components',
      '',
      'One line each, and the file with its page: how it is called, every prop, accessibility. Read only the files of the components you use.',
      ...KINDS.flatMap((k) => ['', `## ${k.title.en}`, '', ...k.pages.map((slug) => pageBySlug(slug)!).map((p) => `- [${nameOf(p, 'en')}](components/${p.slug}.md) (${p.verb!.en.toLowerCase()}): ${(p.signature ?? p.description).en}`)]),
      '',
    ].join('\n'),
  )
  // And the page on building a whole screen, which the skill points to by name.
  write('skills/liquid-glass/references/layout.md', `${GENERATED}\n\n${pageToMarkdown(pageBySlug('layout')!, 'en')}`)
}
