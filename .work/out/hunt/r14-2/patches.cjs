// `{n} guests` comes from React in two pieces: one text, as GlassSwap has it (`joined`)
module.exports = [
  ['glass-layer.tsx', 'function joined(children: ReactNode[]): ReactNode[] {', 'export function joined(children: ReactNode): ReactNode {\n  if (!Array.isArray(children)) return children'],
  ['glass-layer.tsx', '  const all = [...children]\n', '  const all: ReactNode[] = [...children]\n'],
  ['glass-layer.tsx', '{joined(children).map((child, i)', '{(joined(children) as ReactNode[]).map((child, i)'],
  ['glass-popup.tsx', "import { GlassCanvas, GlassStyles, OFF_HOST, whenSettled,", "import { GlassCanvas, GlassStyles, OFF_HOST, joined, whenSettled,"],
  ['glass-popup.tsx', 'export const spellLabel = (children: ReactNode) => Children.map(children,', 'export const spellLabel = (children: ReactNode) => Children.map(joined(children),'],
  ['glass-sidebar.tsx', "import { followGlass } from './glass-layer'", "import { followGlass, joined } from './glass-layer'"],
  ['glass-sidebar.tsx', 'const parted = (children: ReactNode) =>\n  Children.map(children,', 'const parted = (children: ReactNode) =>\n  Children.map(joined(children),'],
  ['glass-navbar.tsx', "import { followGlass } from './glass-layer'", "import { followGlass, joined } from './glass-layer'"],
  ['glass-navbar.tsx', "(words) => Children.map(words, (word)", "(words) => Children.map(joined(words), (word)"],
  // B2: deleted by keyboard from its menu in a Sheet or a Dialog, a row gives the focus to the next row and not to a toast
  ['glass-item.tsx', "const back = () => had !== document.body && document.activeElement === document.body && next?.isConnected", "const lost = () => document.activeElement === document.body || (!had?.closest('[data-glass-toast]') && !!document.activeElement?.closest('[data-glass-toast]'))\n        const back = () => had !== document.body && lost() && next?.isConnected"],
]
