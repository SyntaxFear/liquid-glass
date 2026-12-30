module.exports = [
  // A2: Tailwind finds only class names that are written out
  ['glass-parts.tsx', "? `[:where(&)]:${kind}` : kind === 'flex'", "? (kind === 'flex' ? '[:where(&)]:flex' : '[:where(&)]:grid') : kind === 'flex'"],
]
