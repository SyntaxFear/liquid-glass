const L = "const ids = [...new Set([...first, ...ways.flatMap(({ from, to }) => [from, to])])]"
const rule = (list) => `const found = [...new Set(${list}.flatMap(({ from, to }) => [from, to]))]
  const given = new Set(first)
  // (The order of those that are named holds among themselves: one that only gets a colour does not change its place.)
  const turn = first.filter((id) => found.includes(id))
  const ids = found.every((id) => given.has(id)) ? [...given] : [...new Set([...found.map((id) => (given.has(id) ? turn.shift()! : id)), ...first])]`
module.exports = [['glass-flow-diagram.tsx', L, rule('ways')], ['glass-sankey-chart.tsx', L.replace('ways', 'flows'), rule('flows')]]
