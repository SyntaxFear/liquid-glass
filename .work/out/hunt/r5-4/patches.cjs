module.exports = {
 'glass-sortable-list.tsx': [["${tall ? `min-h-0! flex-1", "${tall ? `${items.length ? 'min-h-0!' : ''} flex-1"]],
 'glass-event-calendar.tsx': [["    const lift = clamp(h.lift.x)\n    const { x, y, w, h: tall } = h.at\n", `    const lift = clamp(h.lift.x)
    const { x, y, w, h: tall } = h.at
    // Let go, and as good as there: it lies among the hours again, under what stands over them, though the page may scroll.
    const board = latest.current.root.current?.querySelector('[data-event-scroll]')
    const near = !h.by && !!board && !isLong(h.span) && Math.abs(h.off.x.x) + Math.abs(h.off.y.x) < 8
    const over = near ? Math.max(0, (board.querySelector('[data-event-top]')?.getBoundingClientRect().bottom ?? 0) - y) : 0
    const under = near ? Math.max(0, y + tall - board.getBoundingClientRect().bottom) : 0
    el.style.clipPath = over || under ? \`inset(\${over ? \`\${over.toFixed(2)}px\` : '-80px'} -80px \${under ? \`\${under.toFixed(2)}px\` : '-80px'})\` : ''
`]],
 'glass-parts.tsx': [["  if (Math.abs(seen - height) < 1 || still()) return 0\n", "  if (!seen || Math.abs(seen - height) < 1 || still()) return 0\n"]],
 'glass-item.tsx': [
  ["  onSelect: () => void\n  /** The button's colour", "  onSelect: () => void | Promise<unknown>\n  /** The button's colour"],
  ["        leaving = null\n        action.onSelect()\n      }", "        leaving = null\n        return action.onSelect()\n      }"],
  ["let leaving: (() => void) | null", "let leaving: (() => void | Promise<unknown>) | null"],
  [`          leaving?.()
          // (Still in the list, a moment later: it was kept.)
          timer = window.setTimeout(() => {
            item?.removeAttribute('data-folded')
            followGlass(document.body)
            rest(0)
          }, 100)`, `          // (Still in the list, a moment later: it was kept. One that asks a server is given the time that takes.)
          const kept = () => {
            if (page.signal.aborted) return
            timer = window.setTimeout(() => {
              item?.removeAttribute('data-folded')
              followGlass(document.body)
              rest(0)
            }, 100)
          }
          const done = leaving?.()
          if (done instanceof Promise) done.then(kept, kept)
          else kept()`]],
 'glass-sortable.ts': [["if (!el || seen === undefined) return\n", "if (!el || !seen) return\n"]],
}
