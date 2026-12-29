module.exports = [
  // 1 story-viewer: people that come or go while it is open: it is there at once, and does not fly by
  ['glass-story-viewer.tsx', 'useState({ id: person.id, index, slides: true })', 'useState({ id: person.id, index, count: people.length, slides: true })'],
  ['glass-story-viewer.tsx', 'if (last.id !== person.id || last.index !== index) setLast({ id: person.id, index, slides: last.id !== person.id && Math.abs(index - last.index) === 1 })', 'if (last.id !== person.id || last.index !== index || last.count !== people.length) setLast({ id: person.id, index, count: people.length, slides: last.id !== person.id && last.count === people.length && Math.abs(index - last.index) === 1 })'],
  // 2 address-input: what the page fills in for what is typed (the city of a ZIP) loses its message too
  ['glass-address-input.tsx', "filled.current = waits ? [] : PARTS.filter((part) => next[part] !== now.current[part] && root.current?.querySelector(`[data-address=${part}][data-invalid]`))", "filled.current = PARTS.filter((part) => next[part] !== now.current[part] && root.current?.querySelector(`[data-address=${part}][data-invalid]${waits ? ':not(:focus-within)' : ''}`))"],
]
