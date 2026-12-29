module.exports = [
  ['glass-card-stack.tsx', '  const index = within(all.at(-1) ?? given', `  // (The cards are other ones than when it was asked for, one that was swiped away has been taken out: your \`value\` says which is on top.)
  if (all.length && keys[within(all.at(-1)!)] !== own.key) {
    all = []
    setAsks({ given, all })
  }
  const index = within(all.at(-1) ?? given`],
  ['glass-radial-menu.tsx', '    const { key } = event\n', `    const { key } = event
    // (Held, the Enter that let them out would choose one, and the next.)
    if (event.repeat && (key === 'Enter' || key === ' ')) return event.preventDefault()
`],
  ['glass-flow-diagram.tsx', 'useSame(nodes?.map(({ id }) => id) ?? [])', 'useSame(nodes?.map(({ id }) => String(id)) ?? [])'],
  ['glass-flow-diagram.tsx', '[node.id, node]', '[String(node.id), node]'],
  ['glass-radial-menu.tsx', "  buttonClassName = '',\n  onClick,", "  buttonClassName = '',\n  style,\n  onClick,"],
  ['glass-radial-menu.tsx', "      ref={root}\n      data-glass-skip=\"\"\n", "      ref={root}\n      style={style}\n      data-glass-skip=\"\"\n"],
]
