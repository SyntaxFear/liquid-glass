module.exports = [
  ['glass-card-stack.tsx', `held.x = event.clientX
        spent.current = true`, `held.x += Math.sign(dx) * HAND.slop
        held.at = Math.abs(held.from) / far()
        spent.current = true`],
  ['glass-card-stack.tsx', `getSelection()?.removeAllRanges()
        return
      }
      const asked = held.from + dx`, `getSelection()?.removeAllRanges()
      }
      const asked = held.from + event.clientX - held.x`],
  ['glass-card-stack.tsx', `moves: false, seen: [] }`, `moves: false, seen: [{ time: event.timeStamp, x: gone.x * side * far() }] }`],
  // (What it was moved by in this very frame is written only in the next.)
  ['glass-card-stack.tsx', `const way = wayOf(held.key)
    if (event?.type`, `const way = wayOf(held.key)
    way.gone.x = held.at
    if (event?.type`],
  ['glass-item.tsx', `drag.x = event.clientX
        spent = true`, `drag.x += Math.sign(event.clientX - drag.x) * SLOP
        spent = true`],
  ['glass-item.tsx', `getGlassEngine()?.dim(event.pointerId)
        return
      }
      const to = Math.min(box.offsetWidth, Math.max(0, drag.at + dx))`, `getGlassEngine()?.dim(event.pointerId)
      }
      const to = Math.min(box.offsetWidth, Math.max(0, drag.at + (event.clientX - drag.x) * way()))`],
  ['glass-item.tsx', `button, moves: false, seen: [] }`, `button, moves: false, seen: [{ time: event.timeStamp, x: at }] }`],
  // tree-table: a second press before your answer goes on from what was asked for, not from what is still drawn
  ['glass-tree-table.tsx', `const toggle = (id: string, to = !open.has(id)) => {
    if (to === open.has(id)) return`, `const toggle = (id: string, to = !now.current.includes(id)) => {
    if (to === now.current.includes(id)) return`],
  ['glass-tree-table.tsx', `const on = states.get(id) !== true
`, `const asked = givenTicked ? tickedOf(tree, new Set<string>(JSON.parse(tickedAsked.current)), false, new Set<string>()) : ticked!
    const on = !endsOf(node).every((one) => asked.has(one))
`],
  ['glass-tree-table.tsx', `const isOpen = !!node.children && open.has(id)`, `const isOpen = !!node.children && now.current.includes(id)`],
]
