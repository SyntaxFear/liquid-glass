module.exports = [
  // The pointer that left before the page had drawn what it read (or a page that answers in a transition): the glass went on lying there.
  ['glass-chart.tsx', `  const set = (index: number | null) => {
    own.current = index
    here.current = index !== null
    if (index !== value) setValue(index)
  }`, `  const set = (index: number | null) => {
    // (What was told last may not be drawn yet: gone again before that, it is told all the same.)
    const told = own.current
    own.current = index
    here.current = index !== null
    if (index !== value || index !== told) setValue(index)
  }`],
]
