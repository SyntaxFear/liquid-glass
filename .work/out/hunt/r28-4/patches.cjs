module.exports = [
  // 1 story-viewer: people keep the order they had when it was opened
  ['glass-story-viewer.tsx', "function Viewer({ people, index, setPerson,", "function Viewer({ people: given, index: place, setPerson,"],
  ['glass-story-viewer.tsx', "  const person = people[index]\n  const focusPane", "  // (A page that puts whoever was seen at the end of its row does so at once: here they stay in the order they had as it opened, and who comes is behind them.)\n  const [order] = useState(() => given.map(({ id }) => id))\n  const rank = ({ id }: GlassStoryPerson) => (order.includes(id) ? order.indexOf(id) : order.length)\n  const people = [...given].sort((a, b) => rank(a) - rank(b))\n  const person = given[place]\n  const index = people.indexOf(person)\n  const focusPane"],
]
