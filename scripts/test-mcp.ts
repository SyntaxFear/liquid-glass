// Talks to the built MCP server as an agent would (mcp/dist, `pnpm mcp:test`) and fails on the first
// thing that is not as the docs say: its tools, the component found for a need, every page, the check
// of code on what is right (every demo of the docs) and on what is wrong.
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { Client } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'

import { KNOWN_AS } from '../mcp/find.ts'
import { newer } from '../mcp/renew.ts'
import { MCP } from '../src/docs/agents.ts'
import { CATALOG, RELEASES } from '../src/docs/content.ts'
import { ROOT, shownDemo } from './shown.ts'

/** What people ask for, and the component they mean: the first one found has to be it (or among the first three, with `~`). */
const NEEDS: [need: string, slug: string][] = [
  ['a modal to rename a project', 'dialog'],
  ['drawer from the right with filters', 'sheet'],
  ['snackbar with undo', 'toast'],
  ['autocomplete for customers from my API', 'combobox'],
  ['switch between day, week and month view', 'tabs'],
  ['pick one of three delivery options with a price each', '~choice-card'],
  ['let people put a list in order by hand', '~sortable-list'],
  ['a list of files people can put in order by hand', '~sortable-list'],
  ['command palette', 'command'],
  ['cmd+k menu', 'command'],
  ['date range for a hotel booking', 'date-range-picker'],
  ['birthday field', 'date-picker'],
  ['FAQ section', 'accordion'],
  ['three dots menu with rename and delete', 'dropdown-menu'],
  ['right click menu on files', 'context-menu'],
  ['are you sure before deleting a row', 'popconfirm'],
  ['show that the page is loading between routes', '~top-loading-bar'],
  ['placeholder while cards load', 'skeleton'],
  ['kpi numbers at the top of a dashboard', 'stat'],
  ['line chart of visits', 'chart'],
  ['chat bubble with streaming answer', 'message'],
  ['chat input with file attachments and model picker', 'prompt-input'],
  ['show the reasoning and tool calls of an agent', 'trace'],
  ['before and after photo comparison', 'compare-slider'],
  ['countdown to launch', 'number-ticker'],
  ['logos of customers scrolling by', 'marquee'],
  ['volume slider', 'slider'],
  ['dark mode on/off setting', 'switch'],
  ['bottom navigation on mobile', 'tab-bar'],
  ['site header with logo and links', 'navbar'],
  ['sortable table with row selection', 'data-table'],
  ['drag and drop file upload', 'file-upload'],
  ['6 digit code from an email', 'otp-input'],
  ['password with strength meter', 'password-input'],
  ['trello like board', 'kanban'],
  ['inline edit of a title', 'editable-text'],
  ['stacked avatars of members', 'avatar-group'],
  ['confirm a payment by sliding', '~slide-to-confirm'],
  ['a button that shows deploying then deployed', 'action-button'],
  ['week view with appointments', 'event-calendar'],
  ['render markdown blog posts', 'typography'],
  ['multi step checkout', 'stepper'],
  ['GlassDialog', 'dialog'],
  ['tooltip for icon buttons', 'tooltip'],
  ['nothing found state', '~empty-state'],
  ['phone number with country code', 'phone-input'],
  ['resizable split view', 'resizable-panels'],
  ['star rating', 'rating'],
  ['weather widget over a photo', 'card'],
  ['play a podcast', 'audio-player'],
  ['actions when items are selected', 'action-bar'],
  ['ticked rows bar', 'action-bar'],
  ['a table of orders that can be sorted and searched', 'data-table'],
  ['filter by status', 'filters'],
  ['searchable dropdown', 'combobox'],
  ['pick several people', 'multi-select'],
  ['zoom a picture', 'lightbox'],
  ['chatbot', '~message-scroller'],
  ['scrollable list', 'scroll-area'],
]

const WRONG = `'use client'
import { GlassSelect } from '@/components/liquid-glass'
import { GlassButton, GlassNothing } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/tabs'
import { GlassButtonGroup } from '@/components/liquid-glass/glass-button-group'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialogContent, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
// <GlassUnseen> in a comment is no code
export function Screen() {
  return (
    <>
      <GlassButtonGroup><GlassButton onClick={() => a > b}>One</GlassButton></GlassButtonGroup>
      <GlassTabs options={o} onChange={(v) => set(v)} />
      <RangeSlider value={v} onValueChange={set} label="Volume" />
      <GlassDatePicker value={new Date()} />
      <GlassButton icon={<Plus />} />
      <GlassDialogContent><p>Hi</p><GlassDialogClose>OK</GlassDialogClose></GlassDialogContent>
      <GlassActionButton onAction={() => new Promise((r) => setTimeout(r, 1000))}>Save</GlassActionButton>
      <GlassTooltip label="x"><span /></GlassTooltip>
      <GlassWizard />
      <div className="backdrop-blur-xl" />
    </>
  )
}`
/** Each has to be named, and nothing else. */
const NAMED = ['The index is there only', "no `GlassNothing`", "no file 'tabs'", 'glass on glass', 'give it an `aria-label`', 'not `onChange`', 'says `onChange`', 'never a `Date`', 'icon alone', 'needs a name', 'not of a timer', '`GlassTooltip` is not imported', 'no `GlassWizard`', 'blur of your own']

const wrong: string[] = []
const ok = (what: string, holds: boolean, more = '') => void (holds || wrong.push(`${what}${more && `: ${more}`}`))

const server = process.argv[2] ? { command: process.argv[2], args: process.argv.slice(3) } : { command: process.execPath, args: [join(ROOT, 'mcp/dist/server.mjs')] }
const client = new Client({ name: 'test', version: '1' })
await client.connect(new StdioClientTransport(server))
const call = async (name: string, args: Record<string, unknown> = {}) => {
  const r = await client.callTool({ name, arguments: args })
  return { text: (r.content as { text: string }[]).map((c) => c.text).join('\n'), error: !!r.isError }
}

const { tools } = await client.listTools()
ok('tools and src/docs/agents.ts', tools.map((t) => t.name).join() === MCP.tools.map((t) => t.name).join(), tools.map((t) => t.name).join())
ok('other names in mcp/find.ts', CATALOG.every((p) => KNOWN_AS[p.slug]) && Object.keys(KNOWN_AS).every((k) => CATALOG.some((p) => p.slug === k)))
ok('version', client.getServerVersion()?.version === RELEASES[0].version)

for (const [need, slug] of NEEDS) {
  const found = [...(await call('find_component', { need })).text.matchAll(/^### \w+ \(`([\w-]+)`\)/gm)].map((m) => m[1])
  ok(`find "${need}"`, slug.startsWith('~') ? found.slice(0, 3).includes(slug.slice(1)) : found[0] === slug, `${slug}, not ${found.join(', ')}`)
}
ok('find: nothing', /Nothing in the kit fits/.test((await call('find_component', { need: 'zxcv qwerty' })).text))

const list = (await call('list_components')).text
ok('list', CATALOG.every((p) => list.includes(`\`${p.slug}\``)))
let longest = 0
for (const p of CATALOG) {
  const page = await call('get_component', { name: p.name! })
  longest = Math.max(longest, page.text.length)
  ok(`page of ${p.name}`, !page.error && page.text.startsWith(`# ${p.name}\n`) && page.text.includes('## API reference'), page.text.slice(0, 60))
  const install = await call('get_install', { components: [p.slug] })
  ok(`install of ${p.slug}`, !install.error && install.text.includes('/r/') && install.text.includes('--overwrite'))
  const file = /add "?([^" ]+\.json)"? --overwrite\n```\n\nNo/.exec(install.text)?.[1]
  const item = JSON.parse(readFileSync(file!, 'utf8'))
  const site = JSON.parse(readFileSync(join(ROOT, `public/r/${item.name}.json`), 'utf8'))
  ok(`the files of ${p.slug} are the site's`, JSON.stringify(item) === JSON.stringify(site))
}
for (const p of CATALOG) ok(`${p.name} in brief`, !(await call('get_component', { name: p.name!, examples: false })).text.split(/^(?=## )/m).some((s) => !/^## (Usage|API)/.test(s) && [...s.matchAll(/^```\w*\n[\s\S]*?^```$/gm)].some((c) => c[0].split('\n').length > 16)))
ok('the start guide speaks of tools', !/references\/|layout\.md|one verb each/.test((await call('get_guide', { topic: 'start' })).text))
ok('a part by its name', (await call('get_component', { name: 'GlassDialogTitle' })).text.startsWith('# GlassDialog\n'))
ok('without examples', !/^## Examples/m.test((await call('get_component', { name: 'dialog', examples: false })).text))
ok('no such component', (await call('get_component', { name: 'hologram' })).error)
ok('the whole kit', (await call('get_install', { components: ['all'] })).text.includes('/r/liquid-glass.json'))
for (const topic of ['start', 'choosing', 'setup', 'layout']) ok(`guide ${topic}`, (await call('get_guide', { topic })).text.length > 1000)

const bad = (await call('check_code', { code: WRONG })).text
for (const n of NAMED) ok(`check names: ${n}`, bad.includes(n))
ok('check names nothing else', bad.split('\n').filter((l) => l.startsWith('- line')).length === NAMED.length, bad)
// (Carousel is held back. Demos may do a thing on purpose that is only worth a look.)
for (const f of readdirSync(join(ROOT, 'src/docs/demos')).filter((x) => x.endsWith('.tsx') && !x.startsWith('glass-carousel'))) {
  const said = (await call('check_code', { code: shownDemo(f.slice(0, -4)) })).text
  ok(`demo ${f}`, !/, wrong: /.test(said), said)
}

const { prompts } = await client.listPrompts()
ok('prompts', prompts.map((p) => p.name).join() === 'add_component,build_screen')
const add = await client.getPrompt({ name: 'add_component', arguments: { component: 'tabs', what: 'Tabs for my chart.' } })
ok('add_component', (add.messages[0].content as { text: string }).text.startsWith('Tabs for my chart.\n\nUse `GlassTabs`'))
const screen = await client.getPrompt({ name: 'build_screen', arguments: { what: 'A settings page.' } })
ok('build_screen', (screen.messages[0].content as { text: string }).text.startsWith('A settings page.\n\nUse the components'))
const complete = await client.complete({ ref: { type: 'ref/prompt', name: 'add_component' }, argument: { name: 'component', value: 'tab' } })
ok('completion', complete.completion.values.includes('tabs'))
const { resources } = await client.listResources()
ok('resources', resources.length > CATALOG.length)
const { contents } = await client.readResource({ uri: 'liquid-glass://docs/layout' })
ok('resource', (contents[0] as { text: string }).text.startsWith('# Building a screen'))

ok('newer', newer('4.31', '4.30.9') && newer('4.30.10', '4.30.9') && !newer('4.30.9', '4.30.9') && !newer('4.29.9', '4.30') && !newer('x', '1'))

await client.close()
console.log(wrong.length ? `${wrong.join('\n')}\n\nMCP: ${wrong.length} WRONG` : `MCP: ALL OK (${NEEDS.length} needs, ${CATALOG.length} components; longest page ${(longest / 1000).toFixed(0)}k letters)`)
process.exit(wrong.length ? 1 : 0)
