// How each coding agent gets the kit's skill and its MCP server. Plain data, no React, and nothing of
// content.ts: the browser may load this file. The docs pages (content.ts), the prompts (prompts.ts) and
// the landing page all read it, so a tool that changes its setup is changed here and nowhere else.
//
// The formats were read off each tool's own docs on 25 December 2026 (`source`). They move: read the
// page again before changing one.
import { REPO, SITE_ORIGIN } from '../site/config.ts'

// ── The MCP server ──

/** The server's name in every harness, and the skill's. */
export const AGENT_NAME = 'liquid-glass'
/**
 * What `npx` runs: the server as one file with the docs in it, packed by the build (scripts/build-mcp.ts)
 * and served by the site itself. Published on npm one day, its name goes here and every command follows.
 */
export const MCP_PACKAGE = `${SITE_ORIGIN}/mcp.tgz`
const RUN = ['npx', '-y', MCP_PACKAGE]

export type McpTool = { name: string; what: string }

/** The tools are those of mcp/server.ts: scripts/test-mcp.ts fails when they part. */
export const MCP: { name: string; command: string; tools: McpTool[] } = {
  name: AGENT_NAME,
  command: RUN.join(' '),
  tools: [
    { name: 'find_component', what: 'Finds the component for a need said in plain words, and says what each one is not for.' },
    { name: 'list_components', what: 'Every component by kind, one line each.' },
    { name: 'get_component', what: 'One component whole: when to use it, how it is called, examples, every prop, accessibility.' },
    { name: 'get_install', what: 'The exact commands that install one or several components.' },
    { name: 'get_guide', what: 'The rules of the kit, how a project is set up, and how a whole screen is built.' },
    { name: 'check_code', what: 'Reads code that uses the kit and names wrong imports, what is not installed yet and the usual mistakes.' },
  ],
}

// ── The harnesses ──

export type Setup = {
  title: string
  code: string
  lang: 'bash' | 'json'
  /** The file the code goes into, from the root of the project. Without one it is a command. */
  file?: string
}

export type Harness = {
  id: string
  name: string
  /** What is written before a request to call the skill by name; empty where it is asked for in words. */
  call: string
  /** The skill first, then the MCP server. */
  setup: [skill: Setup, mcp: Setup]
  /** How to see that both are there. */
  check: string
  source: string
}

const skill = (agent: string): Setup => ({ title: 'Add the skill', lang: 'bash', code: `npx skills add ${REPO} --skill ${AGENT_NAME} --agent ${agent} --yes` })
const MCP_TITLE = 'Connect the MCP server'
const command = (code: string): Setup => ({ title: MCP_TITLE, lang: 'bash', code })
/** JSON as one writes it by hand: a list of words stays on its line. */
const pretty = (content: object) => JSON.stringify(content, null, 2).replace(/\[[^\[\]{}]*\]/g, (list) => list.replace(/\s*\n\s*/g, ' ').replace('[ ', '[').replace(' ]', ']'))
const file = (path: string, content: object): Setup => ({ title: MCP_TITLE, lang: 'json', file: path, code: pretty(content) })

/** The form most tools read. */
const MCP_SERVERS = { mcpServers: { [AGENT_NAME]: { command: RUN[0], args: RUN.slice(1) } } }

export const HARNESSES: Harness[] = [
  {
    id: 'claude-code',
    name: 'Claude Code',
    call: `/${AGENT_NAME}`,
    setup: [skill('claude-code'), command(`claude mcp add --scope project ${AGENT_NAME} -- ${MCP.command}`)],
    check: 'Start `claude` in the project and type `/mcp`: liquid-glass is in the list. The first time, it asks whether the project\'s server may run.',
    source: 'https://code.claude.com/docs/en/mcp',
  },
  {
    id: 'codex',
    name: 'Codex',
    call: `$${AGENT_NAME}`,
    setup: [skill('codex'), command(`codex mcp add ${AGENT_NAME} -- ${MCP.command}`)],
    check: 'Type `/mcp` for the server and `/skills` for the skill.',
    source: 'https://learn.chatgpt.com/docs/extend/mcp',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    call: `@${AGENT_NAME}`,
    // (The form of version 1, which version 2 reads as well.)
    setup: [skill('opencode'), file('opencode.json', { $schema: 'https://opencode.ai/config.json', mcp: { [AGENT_NAME]: { type: 'local', command: RUN, enabled: true } } })],
    check: 'Run `opencode mcp list`: liquid-glass is connected.',
    source: 'https://opencode.ai/docs/mcp-servers',
  },
  {
    id: 'grok-build',
    name: 'Grok Build (Cursor)',
    call: `/${AGENT_NAME}`,
    // (Cursor's new name. The app and the terminal version both read Cursor's file.)
    setup: [skill('cursor'), file('.cursor/mcp.json', MCP_SERVERS)],
    check: 'Start it again after saving the file. In the terminal version, `grok inspect` lists what it has loaded.',
    source: 'https://docs.grok.com/build/features/mcp-servers',
  },
  {
    id: 'copilot',
    name: 'GitHub Copilot',
    call: `/${AGENT_NAME}`,
    setup: [skill('github-copilot'), file('.mcp.json', { mcpServers: { [AGENT_NAME]: { type: 'stdio', command: RUN[0], args: RUN.slice(1), tools: ['*'] } } })],
    check: 'Type `/` in the chat: liquid-glass is among the skills.',
    source: 'https://code.visualstudio.com/docs/agents/reference/mcp-configuration',
  },
  {
    id: 'antigravity',
    name: 'Antigravity (Gemini CLI)',
    call: `/${AGENT_NAME}`,
    setup: [skill('antigravity-cli'), file('.agents/mcp_config.json', MCP_SERVERS)],
    check: 'Still on Gemini CLI? The same skill works, and the same lines go into `.gemini/settings.json`.',
    source: 'https://antigravity.google/docs/cli/gcli-migration',
  },
]

/** Every other tool: the skills CLI finds the ones that are installed and asks. */
export const ANY_HARNESS: { setup: [skill: Setup, mcp: Setup] } = {
  setup: [
    { title: 'Add the skill', lang: 'bash', code: `npx skills add ${REPO} --skill ${AGENT_NAME}` },
    { title: MCP_TITLE, lang: 'json', code: pretty(MCP_SERVERS) },
  ],
}

/** For the AGENTS.md (or CLAUDE.md) of a project that uses the kit: the least an agent has to know, always in its sight. */
export const AGENTS_MD = `## UI: Liquid Glass

- The glass components in \`components/liquid-glass/\` are installed files: never edit, rewrite or imitate them.
- Before building a control, look for it in the kit: the \`${AGENT_NAME}\` skill, \`find_component\` of the \`${AGENT_NAME}\` MCP server, or ${SITE_ORIGIN}/llms.txt
- Read a component's page before using it: ${SITE_ORIGIN}/docs/<component>.md
- Import each from its own file: \`@/components/liquid-glass/glass-button\`
- Change the look through props, \`className\` and \`--glass-tint\` only.
- Glass is for controls. Never put glass on glass; content rests on one quiet panel.`
