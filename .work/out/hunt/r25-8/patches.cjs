const T = 'glass-data-table.tsx'
module.exports = [
  ...require('./patch-map.cjs'),
  ['glass-tree-table.tsx', 'now.current = to ? [...now.current, id] :', 'now.current = to ? [...now.current.filter((one) => one !== id), id] :'],
  ['glass-pricing-table.tsx', 'max-w-44 min-w-28', 'max-w-52 min-w-28'],
  [T, 'slideHeight, useValue }', 'slideHeight, useHeld, useValue }'],
  [T, '  const latest = useRef({ chosen, order, setSelected })\n  latest.current = { chosen, order, setSelected }', `  // (The next tick goes on from what was asked for: a list of yours may come late.)
  const [, hold, held] = useHeld(givenSelected && JSON.stringify(givenSelected), '[]')
  const picked = () => (givenSelected ? (JSON.parse(held.current) as string[]).filter((id) => manual || known.has(id)) : chosen)
  const pick = (next: string[]) => {
    if (givenSelected) hold(JSON.stringify(next))
    setSelected(next)
  }
  const latest = useRef({ picked, order, pick })
  latest.current = { picked, order, pick }`],
  [T, 'const { chosen, order, setSelected } = latest.current', 'const { picked, order, pick } = latest.current\n      const chosen = picked()'],
  [T, 'setSelected(on ? [...new Set([...chosen, ...taken])]', 'pick(on ? [...new Set([...chosen, ...taken])]'],
  [T, 'setSelected(on ? [...new Set([...chosen, ...order])] : chosen.filter((id)', 'pick(on ? [...new Set([...picked(), ...order])] : picked().filter((id)'],
  [T, 'selectionActions?.(chosen, () => setSelected([]))', 'selectionActions?.(chosen, () => pick([]))'],
  [T, 'onClick={() => setSelected([])}', 'onClick={() => pick([])}'],
]
