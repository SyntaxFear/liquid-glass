// The site's address, the repository and the commands made from them. Plain TS (no React): the build reads it too.
// SITE_ORIGIN and REPO are the only places that know the site's address and the repository: every command,
// page, prompt and agent setup is made from them, and the build checks README.md and the skill against them.
export const SITE_ORIGIN = 'https://liquidglasskit.vercel.app'
/** The repository the kit and its skill are installed from. */
export const REPO = 'SyntaxFear/liquid-glass'
export const REPO_URL = `https://github.com/${REPO}`
/** The shadcn CLI every install command runs, pinned: `@latest` would run a CLI no one has reviewed. Bump it by hand. */
export const SHADCN_VERSION = '4.24.1'

/** localStorage key of an explicit theme choice. */
export const THEME_KEY = 'liquid-glass-theme'
/** sessionStorage key: the landing entrance has played this session. */
export const ENTERED_KEY = 'liquid-glass-entered'

/** localStorage key of the chosen package manager (install commands). */
export const PM_KEY = 'liquid-glass-pm'

export const PACKAGE_MANAGERS = ['pnpm', 'npm', 'yarn', 'bun'] as const
export type PackageManager = (typeof PACKAGE_MANAGERS)[number]

const RUNNERS: Record<PackageManager, string> = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx --bun' }

/** The shadcn CLI command that installs one registry item, or several. */
export const installCommand = (item: string | string[], pm: PackageManager = 'npm') => `${RUNNERS[pm]} shadcn@${SHADCN_VERSION} add ${[item].flat().map((name) => `${SITE_ORIGIN}/r/${name}.json`).join(' ')}`

const ADD: Record<PackageManager, string> = { pnpm: 'pnpm add', npm: 'npm install', yarn: 'yarn add', bun: 'bun add' }

/** The commands for what shown code needs besides its page's component. (The packages first: the CLI may ask something, and would take a second line pasted after it for the answer.) */
export const needsCommand = ({ items, packages }: { items: string[]; packages: string[] }, pm: PackageManager = 'npm') => [...(packages.length ? [`${ADD[pm]} ${packages.join(' ')}`] : []), ...(items.length ? [installCommand(items, pm)] : [])]

/** og:url and the picture of one path; the rest of the share card is set once in __root. */
export function shareMeta(path: string) {
  return [
    { property: 'og:url', content: SITE_ORIGIN + path },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:image', content: `${SITE_ORIGIN}/share.jpg` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
  ]
}

/** The canonical address of one path. */
export const canonical = (path: string) => ({ rel: 'canonical', href: SITE_ORIGIN + path })
