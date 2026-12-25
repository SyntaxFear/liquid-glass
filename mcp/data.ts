// What the server knows, written into data.json by scripts/build-mcp.ts out of the docs and the kit.

export type Component = {
  slug: string
  /** The export one imports: `GlassButton`. */
  name: string
  title: string
  kind: string
  verb: string
  signature: string
  description: string
  use: string[]
  avoid: string[]
  /** Its file under `components/liquid-glass/`, as an import names it: `glass-button`, `controls/Switch`. */
  file: string
  /** The item of the registry that brings it. */
  item: string
  /** It says `onValueChange`, and not `onChange`. */
  valueChange?: boolean
}

export type Item = {
  name: string
  /** Everything of the registry's JSON but the contents of its files: those are in `files`, by `path`, once each. */
  json: { files: { path: string; type: string; target: string }[]; [key: string]: unknown }
}

export type Data = {
  version: string
  site: string
  shadcn: string
  components: Component[]
  items: Item[]
  /** The kit's files as the registry ships them, by path in the repository. */
  files: Record<string, string>
  /** What each of them exports, by the name an import uses: `glass-button`. */
  exports: Record<string, string[]>
  /** The pages as Markdown, by slug. */
  pages: Record<string, string>
  /** The prompt of each component, by slug. */
  prompts: Record<string, string>
  /** Asked for with `get_guide`. */
  guides: Record<string, string>
}
