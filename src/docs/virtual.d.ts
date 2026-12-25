// The modules scripts/docs-data.ts makes out of content.ts.

declare module 'virtual:docs/nav' {
  const nav: import('./site-data').Nav
  export default nav
}

declare module 'virtual:docs/entries' {
  type Module = import('../site/pages').PageModule | import('../site/pages').ReleasesModule
  /** Where the pages of a language are, by slug, and `changelog`: lazy imports in the browser, the modules themselves on the server. */
  type Table = { entries: Record<string, Module | (() => Promise<Module>)> }
  export const table: Record<import('../site/i18n').Locale, Table | (() => Promise<Table>)>
  /** On the server: the files each of them is in the browser, by `<locale>/<slug>`, and those of a route's component, by `route/<its file>`. */
  export const files: Record<string, string[]>
}

declare module 'virtual:docs/prompt/*' {
  /** The whole prompt, as Markdown. A harness's own `call` (agents.ts) and a space go before it. */
  export const prompt: string
  /** What it asks for, in a sentence. */
  export const task: string
}

declare module 'virtual:docs/tiles' {
  type Module = { default: import('react').ComponentType }
  /** The demo of each component by slug: a lazy import in the browser, the module itself on the server. */
  export const tiles: Record<string, Module | (() => Promise<Module>)>
}

declare module 'virtual:docs/needs/*' {
  /** What the docs say of each component, for finding one by what it is needed for. */
  export const needs: import('./site-data').Need[]
}
